
let querystring=require('querystring');

function userDataSubmit(req,resp)
{
    let dataBody=[];
req.on("data", (chunk) => {
        dataBody.push(chunk);
    });

    req.on("end", () => {
        let rawData=Buffer.concat(dataBody).toString();
        let readableData=querystring.parse(rawData);
        let msg="my name is "+ readableData.name +" my email is " + readableData.email;
        console.log(msg);

    })

    resp.write('<h1>User Data are submit successfully</h1>')
   
}
module.exports=userDataSubmit;
