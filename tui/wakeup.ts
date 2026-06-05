import {select , isCancel} from "@clack/prompts";
import chalk from "chalk";
import figlet from "figlet";
import Standard from "figlet/fonts/Standard";
import { runCliMode } from "../Modes/cli";

const BANNER_FONT = "ANSI Shadow";
const SHADOW = chalk.hex('#5b4d9e');
const FACE = chalk.hex('#e8dcf8').bold;


function printBannerWithShadow(ascii: string) {

  const bannerLines = ascii.replace(/\s+$/, '').split('\n');
  const maxLen = Math.max(...bannerLines.map((l) => l.length), 0);
  const rowWidth = maxLen + 2;

  for (const line of bannerLines) {
    console.log(SHADOW(('  ' + line).padEnd(rowWidth)));
  }
  process.stdout.write(`\x1b[${bannerLines.length}A`);
  for (const line of bannerLines) {
    console.log(FACE(line.padEnd(rowWidth)));
  }
  console.log();
}

export async function runWakeup() {
    let ascii : string;
    try{
        ascii = figlet.textSync("Arya-OpenClaw", {font : BANNER_FONT});

    }catch{
        ascii = figlet.textSync("Arya-OpenClaw", {font : "Standard"});
    }

    printBannerWithShadow(ascii);

    const mode = await select({
        message : " Choose your mode ",
        options : [
            {value: "cli" , label : "CLI mode"},
            {value: "telegram" , label : "Telegram mode"},
            {value: "exit" , label : "Exit"}
        ]
    });

    if(isCancel(mode || mode === "exit")){
        console.log(chalk.dim("\n GoodBye. \n"));
        return ;
    }

    if(mode === "cli"){
        await runCliMode();
    }else {
        console.log(chalk.dim("Starting Telegram Mode ..."));
    }


}
