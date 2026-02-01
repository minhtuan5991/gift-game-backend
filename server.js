import express from "express";
import http from "http";
import {Server} from "socket.io";

const app=express();
const server=http.createServer(app);

const io=new Server(server,{cors:{origin:"*"}});

let state={openedBox:null,question:null,starResult:null};

const questions=[
 "5đ-Còn gì để mất đâu, liều ăn nhiều thôi nào😇",
 "5.5đ-Nay chưa thắp hương à😘",
 "6đ-Cũng đáng thử ngôi sao may mắn đấy🤔",
 "6.5đ-Có tài rồi bấm ngôi sao xem có xỉu không nào🥰",
 "7đ-Khá quá nhỉ, chắc là thôi chứ ngôi sao gì nữa😘",
 "7.5đ-Hay là thử xem còn may được hơn nữa không😘",
 "8đ-Cao đấy, nhưng mà chưa Tày đâu😂",
 "8.5đ-Chọn Ngôi sao được ăn cả ngã nằm im😘",
 "9đ-Nay chắc hương khói đầy đủ phải không😂",
 "9.5đ-Thầy Huấn sai rồi, không làm mà vẫn có ăn💖"
];

io.on("connection",socket=>{
 socket.emit("sync",state);

 socket.on("open-box",boxId=>{
  const q=questions[Math.floor(Math.random()*questions.length)];
  state.openedBox=boxId;
  state.question=q;
  state.starResult=null;
  io.emit("box-opened",{boxId,question:q});
 });

 socket.on("spin-star",()=>{
  const lucky=Math.random()<0.1;
  state.starResult=lucky;
  io.emit("star-result",{lucky});
 });
});

server.listen(process.env.PORT||3000);
