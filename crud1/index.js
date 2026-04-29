

 let fs=require('fs');
 let input=process.argv[2];

  if(input === "Write")
  {
    let name=process.argv[3];
    let content=process.argv[4];
    fs.writeFileSync(`File/${name}.txt`, content);
    console.log('file created successfully');
  }

   else if( input === 'Read')
   {
      let name=process.argv[3];
       let data=fs.readFileSync(`File/${name}.txt`, 'utf-8');
       console.log(data);

   }

   else if(input === 'Update')
   {
     let name=process.argv[3];
     let content=process.argv[4];
     fs.appendFileSync(`File/${name}.txt`,content);
     console.log('file are changes successfully');
   }

   else if(input === 'Delete')
   {
     let name=process.argv[3];
      fs.unlinkSync(`File/${name}.txt`);
      console.log('file deleted successfully');
   }