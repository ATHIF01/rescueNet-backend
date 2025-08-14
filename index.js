require('dotenv').config()

require('./DB/connection')

const express = require('express')

const cors = require('cors')
const router = require('./Routes/router')

const rnServer = express()

rnServer.use(express.json())

rnServer.use(cors())



rnServer.use(router)

const PORT =  5002



rnServer.listen(PORT,()=>{
    console.log(`server is running in port ${PORT}`);
    
})

