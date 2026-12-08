/* ---------- Cal 2026-12-07: every chat message is its own post ----------
   Cal (Town board chat): "when I posted two messages one after the other, it appended it to the same message. Make consecutive messages
   be their own posted message so it doesn't look cluttered." This replaces his 11-10 ask (W49, 29t_chat.js: one player's lines within
   5 minutes shared one header, Discord style). Now no lines are joined: each message has its own face, name and time, and your own each
   keep their ×. */
TCHRUN=0;
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV354={log:function(docs,r){var keep=TCH.docs;TCH.docs=docs;try{return tchLogHtml(r||1)}finally{TCH.docs=keep}}};
