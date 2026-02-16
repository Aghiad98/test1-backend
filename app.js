
const data100= require("./data100")
const yargs = require("yargs/yargs")
const { hideBin } = require("yargs/helpers")

const argv = yargs(hideBin(process.argv))

argv.command({
    command: "add",
    describe: "to add an item",
   builder: {
    id: {
        describe: "id of person",
        demandOption: true,
        type: "string"
    },
    fname: {
        describe: "first name",
        demandOption: true,
        type: "string"
    },
    lname: {
        describe: "last name",
        demandOption: true,
        type: "string"
    },
    age: {
        describe: "age",
        demandOption: true,
        type: "number"
    },
    city: {
        describe: "city",
        demandOption: true,
        type: "string"
    }
},
    handler: (x) => {
      data100.addPerson(x.fname, x.lname,x.age,x.city,x.id)
    }
})



argv.command({
    command:"delete",
    describe:"to delete an item",
   builder: {
    id: {
        describe: "id of person",
        demandOption: true,
        type: "string"
    }
},
       handler: (x) => {
      data100.deleteData(x.id)
    }
})


    argv.command({
    command: "read",
    describe: "to read an item",
    builder: {
        id: {
            describe: "this is the id of the item",
            demandOption: true,
            type: "string"
        }
    },
    handler: (x) => {
      data100.readData(x.id)
    }
})
  
argv.command({
    command:"list",
    describe:"to list Data",
   
       handler: () => {
      data100.listData()
    }
})
argv.parse()