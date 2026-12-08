
import {cn} from "@/lib/utils";


const STEPS = [
    {number :1 , label:"Shipping"},
    {number :2 , label:"Delivery"},
    {number :3 , label:"Review & Pay"},
] as const;



export default function stepIndicator({currentStep}: {currentStep: 1|2|3}) {
    return (
        <nav aria-label="Checkout progress">
            <ol className="grid grid-cols-3 gap-2">
                {STEPS.map((step) => {
                    const isCurrent = step.number === currentStep;
                    const isCompleted = step.number < currentStep;

                    return(
                     <li
                        key={step.number}
                        aria-current={isCurrent ? "step" : undefined}
                        className={cn(
                            "flex items-center gap-2 rounded-md border px-3 py-2 text-sm",
                            isCurrent && "border-primary bg-primary/5 font-semibold",
                            isCompleted && "border-muted bg-muted/40 text-foreground",
                            !isCurrent && !isCompleted && "text-muted-foreground"
                        )}
                     >
                         <span
                         className={cn(
                             "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                             isCurrent && "bg-primary text-primary-foreground",
                             isCompleted && "bg-success text-background",
                             !isCurrent && !isCompleted && "border"
                         )}
                         >
                         {step.number}

                         </span>
                         <span className="truncate">{step.label}</span>
                     </li>
                    );
                })}
            </ol>
        </nav>
    );
}