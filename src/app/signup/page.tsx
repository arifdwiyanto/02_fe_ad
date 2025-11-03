"use client";
import * as React from 'react';
import { Input } from '@/components/ui/input';
import { useRouter } from "next/navigation";
import axios from "axios";
import * as z from "zod";

interface ISignUpPageProps { }

const SignUpPage: React.FunctionComponent<ISignUpPageProps> = (props) => {
    const router = useRouter();
    // Controlled inputs so we can validate as user types
    const [username, setUsername] = React.useState<string>("");
    const [email, setEmail] = React.useState<string>("");
    const [password, setPassword] = React.useState<string>("");

    // Simple zod schema (beginner-friendly)
    const signUpSchema = z.object({
        username: z.string().min(1, { message: "Username is required" }),
        email: z.string().email({ message: "Invalid email address" }),
        password: z.string().min(8, { message: "Password must be at least 8 characters" }),
    });

    // Per-field schemas for live validation
    const usernameSchema = z.string().min(1, { message: "Username is required" });
    const emailSchema = z.string().email({ message: "Invalid email address" });
    const passwordSchema = z.string().min(8, { message: "Password must be at least 8 characters" });

    type SignUpData = z.infer<typeof signUpSchema>;

    const [errors, setErrors] = React.useState<Partial<Record<keyof SignUpData, string>>>({});

    // Live validation handlers: validate one field and clear its error when valid
    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setUsername(val);
        const res = usernameSchema.safeParse(val);
        setErrors((prev) => ({ ...prev, username: res.success ? undefined : res.error.issues[0].message }));
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setEmail(val);
        const res = emailSchema.safeParse(val);
        setErrors((prev) => ({ ...prev, email: res.success ? undefined : res.error.issues[0].message }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setPassword(val);
        const res = passwordSchema.safeParse(val);
        setErrors((prev) => ({ ...prev, password: res.success ? undefined : res.error.issues[0].message }));
    };

    const onButtonSignUp = async () => {
        try {
            const payload = {
                username: username.trim(),
                email: email.trim(),
                password,
            };

            const parsed = signUpSchema.safeParse(payload);
            if (!parsed.success) {
                const fieldErrors: Partial<Record<keyof SignUpData, string>> = {};
                for (const issue of parsed.error.issues) {
                    const key = issue.path[0] as keyof SignUpData | undefined;
                    if (key) fieldErrors[key] = issue.message;
                }
                setErrors(fieldErrors);
                return; // stop submission when invalid
            }

            // valid - clear errors and submit
            setErrors({});

            const response = await axios.post("https://giftedvacation-us.backendless.app/api/data/Users", payload);
            alert("Successfully Sign Up!");
            if (response.status === 200 || response.status === 201) {
                router.push("/signin");
            }
        } catch (error) {
            console.log(error);
            alert("Signup failed. Check console for details.");
        }
    }

    return (
        <div className="w-105 p-6 shadow rounded-2xl m-auto">
            <h2 className="text-xl font-bold mb-6">Create Account</h2>
            <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); onButtonSignUp(); }}>
                <div>
                    <Input
                        type="text"
                        placeholder="Input Username"
                        value={username}
                        onChange={handleUsernameChange}
                        aria-invalid={!!errors.username}
                    />
                    {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username}</p>}
                </div>

                <div>
                    <Input
                        type="email"
                        placeholder="Input Email"
                        value={email}
                        onChange={handleEmailChange}
                        aria-invalid={!!errors.email}
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                <div>
                    <Input
                        type="password"
                        placeholder="Input Password"
                        value={password}
                        onChange={handlePasswordChange}
                        aria-invalid={!!errors.password}
                    />
                    {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                </div>

                <button type="submit" className="w-full bg-slate-800 p-1.5 rounded-md text-white font-semibold">Sign Up</button>
            </form>
        </div>
    );
};

export default SignUpPage;
