const express = require('express');
const fs = require('fs');
const multer = require('multer');
const path = require('path');

const router = express.Router();
const rootDir = __dirname;
const chunksDir = path.join(rootDir, 'chunks');
const uploadsDir = path.join(rootDir, 'uploads');

// Configure Multer to retain individual chunks in a temporary directory
const upload = multer({dest: chunksDir})

router.get('/', (req, res) => {
  res.send('Hello World!')
})

router.post('/upload', upload.single('chunk'), (req, res) => {
  const {fileId, chunkIndex, chunk} = req.body;

  if(!fileId || chunkIndex === undefined){
    return res.status(400).send({uploadSuccess: false, message: 'fileId and chunkIndex are required'});
  }

  const chunkDir = path.join(chunksDir, fileId);

  // Check if directory for the file already exists.
  if(!fs.existsSync(chunkDir)){
    fs.mkdirSync(chunkDir, {recursive: true});
  }

  // Create a file with name {chunkIndex}.part under the chunkDir
  const chunkPath = path.join(chunkDir, `${chunkIndex}.part`);

  // Push the chunk content into the respective .part.
  if(req.file){
    fs.renameSync(req.file.path, chunkPath);
  } else if(typeof chunk === 'string' || Buffer.isBuffer(chunk)){
    fs.writeFileSync(chunkPath, chunk);
  } else if(chunk && Array.isArray(chunk.data)){
    fs.writeFileSync(chunkPath, Buffer.from(chunk.data));
  } else {
    return res.status(400).send({
      uploadSuccess: false,
      message: 'No chunk file received. Send multipart/form-data with a file field named chunk.'
    });
  }

  return res.send({uploadSuccess: true, message: `Chunk ${chunkIndex} uploaded successfully`})

  //if(req.body.chunkIndex === 5){
  //  res.send({ uploadSuccess: false, reqData: req.body })
  //}
  //res.send({ uploadSuccess: true, reqData: req.body })
})

router.post("/merge", async(req, res)=>{
  const { fileId, fileName, totalChunks } = req.body;
  const chunkDir = path.join(chunksDir, fileId);
  const finalFilePath = path.join(uploadsDir, fileName);

  // Ensure target upload directory exists
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, {recursive: true});
  }

  // Merge all chunks into the final file
  const writeStream = fs.createWriteStream(finalFilePath);
  for (let i = 0; i < totalChunks; i++) {
    const chunkPath = path.join(chunkDir, `${i}.part`);
    if (fs.existsSync(chunkPath)) {
      const data = fs.readFileSync(chunkPath);
      writeStream.write(data);
    } else {
      return res.status(400).send({ mergeSuccess: false, message: `Chunk ${i} is missing` });
    }
  }
  writeStream.end();

  // Optionally, clean up the chunks directory
  fs.rmSync(chunkDir, { recursive: true, force: true });

  return res.send({ mergeSuccess: true, message: 'File merged successfully', filePath: finalFilePath });
})

module.exports = router