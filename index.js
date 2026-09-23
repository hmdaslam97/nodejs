const express = require('express');
const cors = require('cors');
const chunkUploader = require('./api/LargeFileUploader/chunkUploader');


const app = express()
app.use(cors());
app.use(express.json());
app.use('/chunk-uploader', chunkUploader);

if(require.main === module){
  app.listen(3001, () => {
    console.log("Server is running on port 3001")
  })
}

module.exports = app