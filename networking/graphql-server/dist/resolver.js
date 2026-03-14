import { authors, books } from "./data.js";
// This resolver retrieves books from the "books" array above.
export const resolvers = {
    Book: {
        author: (parent) => {
            console.log(parent, authors);
            // console.log(
            //   authors.find((author) => author.authorId === parent.authorId),
            // );
            return authors.find((author) => author.authorId === parent.authorId);
        },
    },
    Query: {
        books: () => books,
        authors: () => authors,
    },
};
