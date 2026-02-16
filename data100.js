const fs = require("fs")

const loadInfo = () => {
    try {
        const dataJson = fs.readFileSync("data15.json").toString()
        return JSON.parse(dataJson)
    } catch (e) {
        return []
    }
}

const saveData = (allData) => {
    const allDataJson = JSON.stringify(allData)
    fs.writeFileSync("data15.json", allDataJson)
}

const addPerson = (fname, lname,age,city,id) => {
    const allData = loadInfo()
    const duplicatedData=allData.filter((obj)=>{
        return obj.id===id
    })
if (duplicatedData.length == 0){
     allData.push({
        id:id,
        fname: fname,
        lname: lname,
        age:age,
        city:city
    })
    
    saveData(allData)
    console.log("Person added successfully")
}else{
    console.log("Error duplicated data")
}}
    const deleteData =(id)=>{
        const allData =loadInfo()
        const datatokeep = allData.filter((obj)=>{
            return obj.id!==id
        })
        saveData(datatokeep)
        
    }

    const readData =(id)=>{
        const allData = loadInfo()
        const itemNedeed = allData.find((obj)=>{
            return obj.id===id 
        })
        if (itemNedeed){
            console.log(itemNedeed)
        }else{
            console.log("ID NEEDED NOT FOUND")
        }
    }


        const listData =()=>{
            const allData = loadInfo()
            allData.forEach((obj) => {
                console.log(obj.fname, obj.lname,obj.city)
            });
        }
module.exports = {
    addPerson,
    deleteData,
    readData,
    listData
}