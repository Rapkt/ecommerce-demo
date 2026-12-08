"use client";

import { useId} from "react";
import {cn} from "@/lib/utils";
import {Label} from "@/components/ui/label";

export interface FormFieldControlProps {
    id:string;
    "aria-invalid":boolean;
    "aria-describedby"?:string;
}

interface FormFieldProps{
    label:string;
    error?:string;
    hint?:string;
    required?:boolean;
    className?:string;
    children:(FieldProps:FormFieldControlProps)=> React.ReactNode;
}

export default function  FormField  ({
    label,
    error,
    hint,
    required = false,
    className,
    children,}:FormFieldProps
) {

    const id = useId();
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;

    const describedBy =
        [hint? hintId: null, error ? errorId:null].filter(Boolean).join(" ") || undefined;
    return (
        <div className={cn("flex flex-col gap-1.5",className)}>
            <Label htmlFor={id} className={cn(error && "text-destructive")}>
                {label}
                {required && (
                    <span aria-hidden="true" className="ml-0.5 text-destructive">
                        *
                    </span>
                )}
            </Label>

            {children({
                id,
                "aria-invalid":Boolean(error),
                "aria-describedby": describedBy,
            })}

            {hint && !error && (
                <p id={hintId} className="text-xs text-muted-foreground">
                    {hint}
                </p>
            )}

            {error && (
                <p
                    id={errorId}
                    role="alert"
                    className="text-xs font-medium text-destructive"
                >
                    {error}
                </p>
            )}
        </div>
    );
}
