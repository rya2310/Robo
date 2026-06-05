import chalk from "chalk";
import {select , isCancel} from '@clack/prompts';

export async function runCliMode(){
    while(true){
        const mode = await select({
            message : "Choose CLI Sub-Mode ",
            options : [
                {value: "agent" , label:"Agent Mode"},
                {value: "plan" , label:"Plan Mode"},
                {value: "ask" , label:"Ask Mode"},
                {value: "back" , label:"Back to main Mode"}
            ],
        });

        if(isCancel(mode) || mode ==="back") return ;

        if(mode === "agent"){console.log("Its Agent Mode ")}
        if(mode === "ask"){console.log("Its Ask Mode ")}
        if(mode === "plan"){console.log("Its Plan Mode ")}

        if(mode !== "agent" && mode !== "ask" && mode !== "plan"){
            console.log(chalk.yellow("\nThe node is not implemented yet.\n"))
        }
    }
}