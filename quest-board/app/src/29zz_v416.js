/* ---------- Cal 2026-12-29: new players get the welcome letter and three catch-up letters, not every old update ----------
   Cal first: "New players that join now, should not be getting all the update messages and coins associated with those messages."
   Then: "Okay nevermind on the welcome letter coins. For new players, Have a welcome letter, but consolidate the update letters into 3
   letters that span those update notes (consolidate them further into 10 bullet points per letter) and spread the original coin amount
   across those letters."
   - The full set an early player could collect was 11,500 coins: the welcome letter 1,000, the launch letter 500, and update letters
     1.50 to 2.70 (11 x 700 + 3 x 1,000). A new player now gets the welcome letter (1,000, unchanged) and three catch-up letters of
     3,500 each (10,500): the same 11,500. Each catch-up letter is 10 bullets describing the game as it is now (a new player never saw
     the old version, so nothing reads "changed" or "now").
   - A save that is still in the character creator when this build loads it (S.created false once the save has loaded) is marked
     S.v416new. Saves that already exist are never marked, so nobody already playing gets anything new or loses anything.
   - A marked player's inbox: the welcome letter, the three catch-up letters, the story letters (ch_...) and letters that come out after
     the day they joined. The old update letters, the launch letter and the conversion notes (Reward Boxes, feedback button) from
     before they joined stay hidden; patch-note letters already start at the version they joined on (29q_news.js pnFrom). */
var V416={coins:3500};
var V416LETTERS=[
  {id:"catch1",subj:"Catching up 1 of 3: your tasks",lines:[
    "Mark a task with up to three ! to keep it at the top of its list.",
    "Tasks can repeat on the days you pick, and even tiny chores pay a little.",
    "Bounties come as 1, 2 and 3-day cards: take two at a time and reroll the rest. Bounty chores need a photo.",
    "Cleaning tasks can take a before and after photo, side by side.",
    "Your photos stay private in a gallery on your profile until you post them.",
    "Tap your player card for your closet and banner, and the emblem beside it for your level, XP and Daily Quest.",
    "Back after a few days away, your first tasks are worth more.",
    "A full workout pays 100 XP and 500 coins and counts toward your four a week, and every set you finish pays too.",
    "There is a daily login calendar, and notices for new posts and bounties about to end.",
    "The city follows the seasons."]},
  {id:"catch2",subj:"Catching up 2 of 3: the Shop and your look",lines:[
    "Brands drop new pieces in the Shop through the week, and the Vault mixes picks from every brand.",
    "The pricier brands come by less often and shine gold.",
    "Everything is tried on before you buy, and anything you only tried on comes off when you leave.",
    "The Shop and the Closet sort by category, with an All tab.",
    "The Stylist has new cuts, colours and eye colours, and the Tattoo Parlor opens new pieces as you level up.",
    "Preview a room upgrade before you buy it. Every upgrade adds a little XP.",
    "Banners open at level 5, some of them move, and your posts keep the banner they went up with.",
    "Effects and your banner live in your profile.",
    "Anything you unlock shows its picture and wears a New mark until you have seen it.",
    "New places explain themselves the first time you open them."]},
  {id:"catch3",subj:"Catching up 3 of 3: the Loft and the town",lines:[
    "The Loft and Town are open from day one, and the Walk-in Closet is free once your Bedroom is coming along.",
    "The Shop has all its doors on one screen, and more open as you level up.",
    "Rooms pay you as you build them up, the Game Room included.",
    "Pass your level trial when it comes up to keep levelling.",
    "Build your own workout plans from a big library. Your workout history is always kept.",
    "Challenges open in their own room, and Town board posts keep the look of the day you posted them.",
    "Surprise rewards come as Reward Boxes: Daily Quest chests, streak chests, lucky finds and level chests. Open them from the top of your Board.",
    "Streak Shields keep your streak alive on a day you miss.",
    "Each level-up adds 1 to a stat, the one furthest from its cap first.",
    "Have an idea? Send it to me from the feedback button in the menu."]}];
function v416New(){return !!(S&&S.v416new)}
function v416Mark(){try{if(typeof loaded!=="undefined"&&loaded&&S&&!S.created&&!S.v416new)S.v416new=APPV}catch(e){}}
var v416Render=render;render=function(){v416Mark();return v416Render.apply(this,arguments)};
INBOXGEN=INBOXGEN||[];INBOXGEN.push(function(){if(!v416New()||!S.created)return [];var join=ibState().at.welcome||today();
  return V416LETTERS.slice().reverse().map(function(L){return {id:L.id,from:"Cal",subj:L.subj,d:join,coins:V416.coins,
    body:'<ul class="wl">'+L.lines.map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ul><p>'+V416.coins.toLocaleString("en-US")+' coins on me. See you in town.</p>'}})});
var v416All=ibAll;ibAll=function(){var L=v416All.apply(this,arguments);if(!v416New())return L;
  var join=ibState().at.welcome||today();
  return L.filter(function(l){if(l.id==="welcome"||/^ch_|^catch\d$/.test(l.id))return true;return !l.d||l.d>join})};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV416={cfg:V416,letters:V416LETTERS,isNew:v416New,mark:v416Mark};
