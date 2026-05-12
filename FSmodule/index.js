const { writeFile, appendFile, mkdir, readFile } = require("fs/promises");

//readfile 
// const readfile = async(file) => {
//     const data = await readFile(file, 'utf-8');
//     console.log(data);
// }
// readfile('sample.txt');

// //create file
// const create = async(file, data) => {
//     await writeFile(file, data);
//     console.log("File created successfully");
// }
// create('newfile.cpp', `cout<<"This is a new file created using fs module.<<endl"`);

//Appendfile
// const abc = async(file, data) => {
//     await appendFile(file, data);
//     console.log("Done");
// }
// abc('sample.txt', 'This is appended data');

//create folder
const myFolder = async(a) => {
    await mkdir(a);
}
myFolder('NewFolder');

const myDirectory = async(a) => {
    await mkdir(a, { recursive: true });
}
myDirectory("src/images/photos/sourav/saikat");