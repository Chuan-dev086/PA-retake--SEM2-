# Halaman Books — Front-End (Student Folder)

This is the folder you work in for the **J620-002-4:2020-C02 Practical
Assessment (B18)**.

## Getting started

1. Make sure the back-end is running first. In a separate terminal:

   ```
   cd b18-retake2-api
   npm install
   npm start
   ```

   The API will be available at **http://localhost:5124**.

2. Then, in this folder:

   ```
   npm install
   npm run dev
   ```

   The app will be available at **http://localhost:5173**.

Run `npm install` in both folders **before** you disconnect from the Internet.
It also installs Bootstrap and React Router, which this app uses offline.

## What you have been given

| File | What it is |
|------|------------|
| `src/main.jsx` | Loads Bootstrap's CSS. You add `BrowserRouter` here. |
| `src/App.jsx` | The page header and the two routes. |
| `src/components/BookList.jsx` | The catalogue (`/`): the book list with its search (title, author or language), genre filter, sorting and pagination. |
| `src/components/BookDetail.jsx` | The Book Details page (`/books/:id`): every detail of one book. |
| `src/utils/api.js` | The functions that call the back-end. |
| `src/App.css` | Optional — your own styles, if Bootstrap's classes are not enough. |

## How to work through it

Every file contains comments that begin with `INSTRUCTION:`. Each one tells you
what has to be built at that point. Complete every `INSTRUCTION:` block.

The app has two pages, so it uses **React Router**. The `react-router` package
is already listed in `package.json`, so `npm install` installs it. Import
everything (`BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`) from
`"react-router"`.

## Important rules

- **All** searching, filtering, sorting and pagination must be done by the
  back-end. Send the correct query parameters and render what comes back — do
  not fetch everything and then filter or sort the array in the browser.
- Do **not** modify anything inside the `b18-retake2-api` folder.
- The full API documentation is in `b18-retake2-api/README.md`.
