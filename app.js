import chalk from "chalk";
import cowsay from "cowsay";
import figlet from "figlet";

const fullName = "Fadila Rahmania";
const nim = "F1D02310048";

console.log(chalk.blue.bold(`Nama Lengkap : ${fullName}`));
console.log(chalk.green.underline(`NIM          : ${nim}\n`));

console.log(
  cowsay.say({
    text: "Semangat Belajar Web! 🚀",
    e: "^^",
    T: "U ",
    f: "turtle"   
  })
);

figlet(fullName, (err, data) => {
  if (err) {
    console.log("Error:", err);
    return;
  }
  console.log(chalk.magenta(data));
});

