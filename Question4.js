const books = [
    { title: "Gitanjali", author: "Rabindranath Tagore" },
    { title: "Harry Potter", author: "J.K. Rowling" },
    { title: "The God of Small Things", author: "Arundhati Roy" },
    { title: "Midnight's Children", author: "Salman Rushdie" }
];
const authorName = books.find(author=>author.title==="Harry Potter");
if(authorName===undefined){
    console.log("Book not found");
}
else{
    console.log(authorName.author);
}
