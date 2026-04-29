

const  fs = require("fs");

//   fs.writeFileSync("File/apple.txt", "This is fruit")
  //  writeFileSync() creates files. If file already exists, it will overwrite.


    // fs.appendFileSync("File/apple.txt", " and this is good for health");
    // appendFileSync() adds new content to existing file

    // const data = fs.readFileSync("File/apple.txt", "utf-8");
//   console.log(data);
//   readFileSync() reads file content. "utf-8" ensures readable string output.

  //   fs.unlinkSync("File/apple.txt");
  //  unlinkSync() removes a file.

      
//    Create File from Terminal

    // node index.js Write fileName "your content"

    const operation = process.argv[2];
    if (operation === "Write") {
    const name = process.argv[3];
    const content = process.argv[4];
    fs.writeFileSync(`File/${name}.txt`, content);
    console.log("File Created");
    }

    //  node index.js Read fileName

    else if (operation === "Read") {
    const name = process.argv[3];
    const data = fs.readFileSync(`File/${name}.txt`, "utf-8");
    console.log(data);
    }

    // Update File from Terminal
    // node index.js update fileName "new content"

      else if (operation === "update") {
  const name = process.argv[3];
  const content = process.argv[4];
  fs.appendFileSync(`File/${name}.txt`, content);
}

//  Delete File from Terminal
//  node index.js delete fileName

   else if (operation === "delete") {
  const name = process.argv[3];
  fs.unlinkSync(`File/${name}.txt`);
}