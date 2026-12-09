# Final Project Journal

# Week 1

This has been kind of a slow week, i did progress with the help of friend from the cafe i work in which i find kinda funny how i am making a cafe game, in the cafe that i work, with a customer that i make coffee for in real life. I find that so funny yet so real it's crazy. 
This week i'm battling with how variables and constants work, i still don't know if drinks should be a constant or a variable, should coffee be a variable? it seems harder that way but i guess im leaning with making it a constant cuz its easier to draw etc, also i wrote down on my notebook each week and what i should do each week, which is helpful right, i know what my goal is and its simplifying the process. Also i realized how i didn't really understand how half of the stuff i learned in this course worked, and that was because i understood them, but making them from scratch i never done that before so doing that made me understand alot alot more. Also the figuring out how to make this project is so much fun, right now i only have a pink blob and coffee and tea and i can't even interact with them, and a table but it doesnt do anything. But trying to come up with ideas to solve issues is so much fun, and it makes me feel proud and satisfied when i do fix it, or when i get help and then i undertsand how to solve the problem. I am looking forward to how this game will turn out.

![Project Screenshot](images/week1.png)

I am still trying to figure out if i want ingredients as a constant or make each drink its own constant, i think that i s what i will do, not only is it easier for me to comprehend, also i think i can make a variable called drinks or something and add like coffee, tea, caramel etc onto it.

I don't think i wanna make this game complicated for now, it's still too early for that, and i think if i can find a way to make it simple with simple code and enjoyable at the same time, then that would be perfect for the finals. And then i might wanna continue coding this game and maybe making it a fully polished video game, it could be my own secret game where nobody gets to see it, or i can probably publish it somewhere.

That is it for this week, i wanna try to implement more stuff for next week and hopefully make sense out of all this haha.

# Week 2
I almost forgot about the journal, but it's ok. Anyways i have the potential layout of the game, also i had alot of trouble with the overlaps, turns out i dont need 3 functions to make different overlaps, i guess lol. 
Here is the layout

![Project Screenshot](images/week2.jpg)

I made overlaps into a problem in my mind, turns out to be the simples things, it's ok tho now i have a very solid structure, i now can take orders! Either coffee or tea, its a randomized generator that picks either both. And now my next challenge is making it into multi picker where it has to choose between coffee and tea, then syrups like caramel and hazelnut, types of milks etc. and i also want to add customer texts, when it takes orders but i think im gunna leave that till i figure out how to do the multi picker thing which is very confusing but i will figure it out. My customer from my real life cafe helped me figure out how to get being able to pick the right order which the customer picked, and that is really fun. Also console.log is a life saver it is very helpful, that is because i think its hard to debug in javascript and so you have to do that yourself, i dont find it that annoying but its ok. I also simplified how you draw the objects using an array which is dope, it used to be drawn manually and now i have a better system of doing that.

Also now that we have th every basics of the game, what comes after will be triple the complexity, i'm imagining alot of "if" statements, alot of maths, and so on and so on. I wanna implement money into the game so that when it hits a certain point it can activate an event, i don't know how the events will work but i guess with like stuff i learned in class, like the one when if you hover the stuff moves which is funny, or like health inspector guy comes in, says the cafe looks dirty then charges you 400 dollars, or the espresso machine breaks and you have to pay money, and if you can't pay you wont be able to serve coffee and the customers start roasting you etc.
I think i am very behind in terms of where i need ot be, i should be presenting next week yet i dont have the necessary stuff to make the game playable in class, i did draw the background now and the table, and i added the other ingredients like caramel and hazelnut, but i don't know how to make them work. that is what is keeping me from polishing this game. I did figure out why the code is not working, that is because of the drink.name thing, here;
![Project Screenshot](images/week2code.png)

when i pick the drink which is either coffee, or tea, it should know which one is the right drink. but it doesnt becuase the other function doesnt know what "drink: random(drinks)" is, for some reason and i don't know how to fix it. 

that is it for week 2!

# Week 3 - FINAL WEEK

I finally figured out how to polish this game! The whole game is almost done! Only thing left is to add drawings, sound effects and also repositioning the overlap circles for the stuff you interact with. I added tons and tons of cool mechanisms! I only realized that this is the final week and i was supposed to have an extra week but i was still doing older assingments so i wasted 1 week but for that im gunna make this journal extra long and have more details. 

Firstly i am really proud on how this turned out, it went from having only 200 lines of code to now more thatn double (around 550 ish), which is still not alot but that is a win for me cuz it is efficient and the game works just fine. I finally figured out why the drink.name wasn't working and as soon as that was done. I was able to finally add features to the game, i added money, texts, touch delay, restrictions, negative and positive responses from the customers, enhanced the user experience, and i will go over each one and explain why im proud of each one! Because after my help with the multiple orders everything else after i did myself, and i feel like i got the hang of this game! anyways here are the stuff i added;

The money system is a clever move, it is simple in practise, if its the right order add plus money, if its wrong add negative cuz its funny. i added a randomiser that picks from 0-20 (yes some people dont pay) and what i plan on using this for, probably for events and challenges, i also plan on paying to add more syrups and ingredients, which is fun its kinda like an upgrade. I also added a counter which counts how many customers you served, which acts like a score but also good source of data if i wanna implement a challenge for example in the future so i got 2 sources where i can do cool things with them.

Texts are very straight forward, it picks the same randomized order and i added like "Hey! can i have (drink.name)" or something similar to that for example. i tried to do json but it seems to be very difficult and i unfortunately don't have enough time to work on this till the submission. so for now it has to be single line of responses which is repetetive yeah but i don't have any alternatives for now. If i wanna try again i would probably do something like add a data file with a bunch of ways to say hello, and a different data that says what comes after hello and put the drink name in between in my main script. but it is too much work for now. so i won't do it, i quite like what i have, i think it gets the job done, although the point of the game is to have very rude customers but it's alright, the customer is rude enough here. And also i am really proud that i was able to figure out how to make a 5 second timer when the customer speaks, when he says his order it displays for 5 seconds and then it leaves forever, if you got the order wrong, the customer will say it again but this time with 3 seconds. also when the customer thanks yoou it si also 3 seconds. i did this very cleverly in the draw function;

![Project Screenshot](images/week3res.png)

Basically if the time is less than 5 seconds it displays, if it is more than 5 seconds the show response will turn off, which i find very clever and i am proud of this!

The delay is my favourite thing, basically when you press on coffee, or tea you have to wait 5 seconds in order to press other ingredients and it won't allow you to press anything until you press coffee or tea!

![Project Screenshot](images/week3.png)
here is the code i did find it online on p5.js and i helped me work it out so im very greatful, i thought this owuld be too complicated to do but turned out great. it does have osme bugs but the fact i got it working in th efirst place is what matters, and i love that i called the variable "brewed" because i am actually brewing coffee or tea which is fun to make code represent real things it makes it feel relevant lol. 

Right now i finished all the necessary stuff, i added sound effects which i find online and manipulated it in ableton, i do wanna make a song but i don't have time, i am known with making songs in 30 minutes but still have to put comments in the codes cuz i don't do that, i should becuase when im trying to make sense of the code i alwasy have to circle back to the beginning all the way to where i am to see i if i made a mistake and where is the mistake, and so it is a long chain of logics that i can't keep up in my mind so i should have done that. i also changed the name of the project cuz it used to be called "test 2" now the commits are gone because clearly you don't do that. But it is ok, in the end i am really proud of how it turned out, the art, the sound effects, it all brings me joy and i finally did something i wanted to do in a long time. It might not be a cool abstract design, or a very trippy art, it is just a cafe game for now, wish it would be a chaotic cafe game, but that requires more effort and complexity. And this is already complex enough.
