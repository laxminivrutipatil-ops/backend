const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let books = {

  "Book001": { bin:1, issueDays:20 },
  "Book002": { bin:2, issueDays:35 },
  "Book003": { bin:3, issueDays:15 },
  "Book004": { bin:4, issueDays:45 }

};

let history = [];
let latestResult = {};

/* PROCESS BOOK */

app.post("/process-book",(req,res)=>{

  const { book_id } = req.body;

  let book = books[book_id];

  if(!book){

    latestResult = {
      valid:false,
      bin:0,
      fine:0,
      status:"Rejected"
    };

    history.push({
      book_id,
      status:"Rejected",
      bin:0,
      fine:0,
      time:new Date().toLocaleTimeString()
    });

    return res.json(latestResult);
  }

  let fine = 0;

  if(book.issueDays > 30){

    fine = (book.issueDays - 30) * 5;
  }

  latestResult = {
    valid:true,
    bin:book.bin,
    fine,
    status:"Sorted"
  };

  history.push({
    book_id,
    status:"Sorted",
    bin:book.bin,
    fine,
    time:new Date().toLocaleTimeString()
  });

  res.json(latestResult);
});

/* RESULT FOR ESP */

app.get("/result",(req,res)=>{

  res.json(latestResult);
});

/* HISTORY */

app.get("/history",(req,res)=>{

  res.json(history);
});

/* STATUS */

app.get("/status",(req,res)=>{

  res.json({
    esp:"Connected"
  });
});

/* ADD BOOK */

app.post("/add-book",(req,res)=>{

  const { book_id, bin, issueDays } = req.body;

  books[book_id] = {
    bin,
    issueDays
  };

  res.json({
    message:"Book Added"
  });
});

/* IMPORTANT FOR RENDER */

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{

  console.log("Server Running");
});