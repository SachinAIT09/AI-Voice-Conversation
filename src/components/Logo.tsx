import React from 'react';

interface LogoProps {
    className?: string;
    showText?: boolean;
}

export function Logo({ className = "", showText = true }: LogoProps) {
    return (
        <div className={`flex items-center ${showText ? "w-full" : "justify-center"} ${className}`}>
            <div
                className={`relative shrink-0 overflow-hidden ${showText ? "h-12 w-48" : "h-9 w-9"
                    }`}
            >
                <img
                    src="https://www.powerconnect.ai/wp-content/uploads/2024/05/POWERCONNECTAI-jMain-Logo-on-Dark-scaled.png"
                    alt="PowerConnect Logo"
                    className={`h-full w-full ${showText ? "object-contain" : "object-cover object-left scale-[1.2]"
                        }`}
                />
            </div>
        </div>
    );
}
