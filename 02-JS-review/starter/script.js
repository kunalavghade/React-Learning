const data = [
  {
    id: 1,
    title: "The Lord of the Rings",
    publicationDate: "1954-07-29",
    author: "J. R. R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El señor de los anillos",
      chinese: "魔戒",
      french: "Le Seigneur des anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 47166,
        reviewsCount: 452,
      },
    },
  },
  {
    id: 2,
    title: "The Cyberiad",
    publicationDate: "1965-01-01",
    author: "Stanislaw Lem",
    genres: [
      "science fiction",
      "humor",
      "speculative fiction",
      "short stories",
      "fantasy",
    ],
    hasMovieAdaptation: false,
    pages: 295,
    translations: {},
    reviews: {
      goodreads: {
        rating: 4.16,
        ratingsCount: 11663,
        reviewsCount: 812,
      },
      librarything: {
        rating: 4.13,
        ratingsCount: 2434,
        reviewsCount: 0,
      },
    },
  },
  {
    id: 3,
    title: "Dune",
    publicationDate: "1965-01-01",
    author: "Frank Herbert",
    genres: ["science fiction", "novel", "adventure"],
    hasMovieAdaptation: true,
    pages: 658,
    translations: {
      spanish: "",
    },
    reviews: {
      goodreads: {
        rating: 4.25,
        ratingsCount: 1142893,
        reviewsCount: 49701,
      },
    },
  },
  {
    id: 4,
    title: "Harry Potter and the Philosopher's Stone",
    publicationDate: "1997-06-26",
    author: "J. K. Rowling",
    genres: ["fantasy", "adventure"],
    hasMovieAdaptation: true,
    pages: 223,
    translations: {
      spanish: "Harry Potter y la piedra filosofal",
      korean: "해리 포터와 마법사의 돌",
      bengali: "হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন",
      portuguese: "Harry Potter e a Pedra Filosofal",
    },
    reviews: {
      goodreads: {
        rating: 4.47,
        ratingsCount: 8910059,
        reviewsCount: 140625,
      },
      librarything: {
        rating: 4.29,
        ratingsCount: 120941,
        reviewsCount: 1960,
      },
    },
  },
  {
    id: 5,
    title: "A Game of Thrones",
    publicationDate: "1996-08-01",
    author: "George R. R. Martin",
    genres: ["fantasy", "high-fantasy", "novel", "fantasy fiction"],
    hasMovieAdaptation: true,
    pages: 835,
    translations: {
      korean: "왕좌의 게임",
      polish: "Gra o tron",
      portuguese: "A Guerra dos Tronos",
      spanish: "Juego de tronos",
    },
    reviews: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 2295233,
        reviewsCount: 59058,
      },
      librarything: {
        rating: 4.36,
        ratingsCount: 38358,
        reviewsCount: 1095,
      },
    },
  },
];

function getBooks() {
  return data;
}


function getBook(id) {
  return data.find((d) => d.id === id);
}
const books = getBooks();
books

const book = getBook(2);
// book
// const title = book.title
// title
// const author = book.author
// author

const {title, author, pages, publicationDate, genres, hasMovieAdaptation} = book
console.log(title, author, genres)

const Genre1 =  genres[0]
const Genre2 =  genres[1]
Genre1; Genre2

const [g1, g2] = genres;
g1; g2;

// Rest | Spread
const [a,b,...c] = genres
c

const arr = [2,1,2,2,3]
const arr1 = [123,12312, ...arr]
arr1


// template litral

const str = `this is template string with val of  ${arr} from array`
str

// turnary operator

const val = 1 > 2 ? "one is grater thant two" : null
val

// chaning

function getTotalCount(book) {
  const gr = book.reviews.goodreads.reviewsCount;
  const lr = book.reviews.librarything?.reviewsCount ?? 0;
  return gr + lr
}

console.log(getTotalCount(getBook(3)))

// Array
const bks = getBooks()

const x = [1,2,3,4,5].map((i)=>i*i)
x

const titles = bks.map((b)=>b.title)
title


// work on object with apply operation
const edata =  bks.map(b=> {
  return {
    title: b.title,
    author:b.author
  }
})

// work on filter dont changes or modifies object
const longboks = books.filter(b=>b.pages > 300).filter(b=>b.hasMovieAdaptation)
longboks


//valarr.reduce(fun, startingval)
const pageCnt = books.reduce((currval, b)=> currval+b.pages, 0)
pageCnt

// Array Sort
// mutates array
const ar = [12,12,12,312,312,312,3,1,1241,3,1,12312,3,6567,12123,123,13,21,3,123,12,,13,12,3]

const asorted = ar.sort((a,b)=>a-b)
asorted
ar
// avid sorting use slice
const dsorted = ar.slice().sort((a,b)=>b-a)
dsorted
ar


const sotedByPages = books.slice().sort((b, a) => b.pages - a.pages)
sotedByPages

// immutable arrays
const newBook = {
  id: 6, 
  title: "harry Poter",
  author:"J. K. Eada"
};

const booksAfterAdd = [...books, newBook]
booksAfterAdd

const afterDel = booksAfterAdd.filter(b=> b.id !== 3)
afterDel

// async javascript 

// placeholeder 

// fetch from url -> wait and convet -> user data
fetch("https://jsonplaceholder.typicode.com/todos")
.then(res => res.json()).
then(data=>console.log(data))


async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos"); // use await to fetch
  return await res.json() // use await to convet 
}

const dat = await getTodos()
dat 


