const cover = (seed) => `https://picsum.photos/seed/booknest-${seed}/500/720`;
export const categories = ['Fiction','Programming','Business','Science','Self Development','History','Romance','Mystery'];
export const books = [
['The Silent Patient','Alex Michaelides','Mystery',399,599,4.5,2840,18,'A shocking psychological thriller about a woman who refuses to speak after a tragic night.'],
['Clean Code','Robert C. Martin','Programming',599,799,4.8,1250,20,'A handbook of agile software craftsmanship for developers who care about their code.'],
['Atomic Habits','James Clear','Self Development',449,599,4.8,5610,35,'Tiny changes, remarkable results: a practical system for building better habits.'],
['The Midnight Library','Matt Haig','Fiction',379,499,4.4,3280,24,'Between life and death there is a library, and every book offers another life.'],
['Sapiens','Yuval Noah Harari','History',549,699,4.7,4120,17,'A brief history of humankind, from ancient ancestors to the modern world.'],
['The Psychology of Money','Morgan Housel','Business',399,499,4.7,4760,29,'Timeless lessons on wealth, greed and happiness.'],
['Project Hail Mary','Andy Weir','Science',469,649,4.6,1910,16,'A lone astronaut must save the earth in this exhilarating space adventure.'],
['It Ends with Us','Colleen Hoover','Romance',349,499,4.4,6390,32,'A moving romance about strength, love, and breaking difficult cycles.'],
['The Da Vinci Code','Dan Brown','Mystery',329,459,4.3,2140,21,'A symbologist follows a trail of secrets hidden in the world’s greatest art.'],
['The Pragmatic Programmer','David Thomas','Programming',699,899,4.8,1540,14,'Your journey to mastery: practical lessons for every software developer.'],
['Deep Work','Cal Newport','Self Development',429,599,4.6,2890,28,'Rules for focused success in a distracting world.'],
['The Alchemist','Paulo Coelho','Fiction',299,399,4.5,5840,44,'A timeless tale of following your dream and listening to your heart.'],
['Thinking, Fast and Slow','Daniel Kahneman','Science',529,699,4.5,1970,19,'A groundbreaking tour of the two systems that drive how we think.'],
['Start With Why','Simon Sinek','Business',449,599,4.5,2460,22,'How great leaders inspire everyone to take action.'],
['The Book Thief','Markus Zusak','History',419,579,4.7,3140,25,'An unforgettable story narrated by Death in Nazi Germany.'],
['Pride and Prejudice','Jane Austen','Romance',269,399,4.6,3540,37,'A cherished classic of wit, romance and first impressions.'],
['Gone Girl','Gillian Flynn','Mystery',389,549,4.3,1620,15,'A clever, dark thriller about a marriage gone terribly wrong.'],
['The Lean Startup','Eric Ries','Business',499,699,4.5,1860,23,'How today’s entrepreneurs use continuous innovation to create success.'],
['A Brief History of Time','Stephen Hawking','Science',479,649,4.6,2230,18,'An accessible exploration of the universe’s greatest questions.'],
['You Don’t Know JS','Kyle Simpson','Programming',559,759,4.7,1170,13,'A deep yet approachable series on the core mechanisms of JavaScript.']
].map((b,i)=>({id:i+1,title:b[0],author:b[1],category:b[2],price:b[3],originalPrice:b[4],rating:b[5],reviews:b[6],stock:b[7],description:b[8],image:cover(i+1),featured:i<6,bestseller:i>5&&i<12,newest:i>14}));
