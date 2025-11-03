import * as React from 'react';
import type { Metadata } from "next";

interface ISignUpLayoutProps {
    children: React.ReactNode;
}

export const metadata: Metadata = {
    title: "Sign Up | Article Dashboard",
    description: "Sign up to article dashboard"
}

const SignUpLayout: React.FunctionComponent<ISignUpLayoutProps> = (props) => {
  return (
    <div className="min-h-screen py-56">
        <main>{props.children}</main>
    </div>
  );
};

export default SignUpLayout;
