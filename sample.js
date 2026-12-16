const { MongoClient } = require("mongodb");

const URI = "mongodb://localhost:27017";
const client = new MongoClient(URI);

async function main() {
  await client.connect();

  const books = client.db("book_db").collection("books");

  await books.deleteMany({});

  // TODO 1 - insertOne with embedded object
  await books.insertOne({
    title: "The Hobbit",
    publisher: {
      name: "HarperCollins",
      country: "France"
    }
  });

  // TODO 2 - insertOne with array
  await books.insertOne({
    title: "Dune",
    tags: ["Science Fiction", "Adventure", "Space"]
  });

  // TODO 3 - insertMany (at least 5 books)
  await books.insertMany([
    {
      title: "Harry Potter",
      publisher: { name: "Bloomsbury", country: "France" },
      tags: ["Fantasy", "Magic", "Adventure"]
    },
    {
      title: "1984",
      publisher: { name: "Penguin", country: "UK" }
    },
    {
      title: "The Little Prince",
      publisher: { name: "Gallimard", country: "France" },
      tags: ["Classic", "Fiction"]
    },
    {
      title: "Dracula",
      tags: ["Horror", "Classic", "Gothic"]
    },
    {
      title: "Pride and Prejudice",
      publisher: { name: "T. Egerton", country: "UK" },
      tags: ["Romance", "Classic"]
    }
  ]);

  // TODO 4 - find all documents
  const allBooks = await books.find().toArray();

  allBooks.forEach(book => {
    console.log(book.title);
  });

  // TODO 5 - findOne with dot notation
  const frenchBook = await books.findOne({
    "publisher.country": "France"
  });

  console.log("French book:", frenchBook.title);

  // TODO 6 - find with filter
  const frenchBooks = await books.find({
    "publisher.country": "France"
  }).toArray();

  console.log("Number of French books:", frenchBooks.length);

  frenchBooks.forEach(book => {
    console.log(book.title);
  });

  // TODO 7 - find with $exists
  const booksWithTags = await books.find({
    tags: { $exists: true }
  }).toArray();

  booksWithTags.forEach(book => {
    console.log(book.title, book.tags);
  });

  await client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});