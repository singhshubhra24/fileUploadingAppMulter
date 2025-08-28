const express = require('express');                                             
const multer = require('multer');
const path = require('path'); 
const cors = require('cors');
const bodyParser = require('body-parser');


// const upload = multer({ dest: 'uploads/' })    used for single file upload
const storage = multer.diskStorage({           //The disk storage engine gives you full control on storing files to disk.
     destination: function (req, file, cb) {
    cb(null, './uploads')
  },
    filename: function (req, file, cb) {
        console.log(file);
        const fname = file.originalname.split('.');
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, fname[0] + uniqueSuffix + '.' + fname[1]); 
  }      
});

const upload = multer({ storage: storage });


const app = express();

//setting the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));    
app.set('views', path.resolve( './views'));   

const PORT = process.env.PORT || 8000;


//setting the public directory
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.resolve('./public')));

//setting the static files
app.use(express.static(path.join(__dirname, 'public')));

//setting all middlewares
app.use(cors());
app.use(express.urlencoded({ extended: true }));


app.post("/profile", upload.single("profileImage"), (req, res) => {
    console.log("file upload");
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }
//   res.send('File uploaded successfully.');
  console.log(req.body);
  console.log(req.file); // Information about the uploaded file
//   res.status(200).send({
//     message: 'File uploaded successfully',
//     file: req.file
//   });
return res.redirect("/");
}); 

// app.get('/files', (req, res) => {
//   fs.readdir('uploads', (err, files) => {
//     if (err) {
//       return res.status(500).send('Unable to scan directory: ' + err);
//     }
//     res.status(200).send(files);
//   });
// }); 

app.get('/', (req, res) => {
  res.render('homepage', { title: 'File Upload Example' })});

//setting the port
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    });
