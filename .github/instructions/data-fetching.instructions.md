---
description: This file describes the data fetching code style for the project.
---

# Data Fetching Guidelines
This document outlines the best practices and guidelines for data fetching in our project. Following these guidelines will help maintain consistency, improve performance, and ensure a better developer experience.

## 1. Use `getServerSideProps` for Server-Side Rendering (SSR)
When you need to fetch data on the server side for each request, use `getServerSideProps`. This is ideal for pages that require up-to-date data on every request.

## 2. Data Fetching Methods
- **Client-Side Fetching**: Use `useEffect` or SWR for fetching data on the client side. This is suitable for pages that do not require SEO or when the data can be fetched after the initial render.

## 3. Avoid Fetching Data in `getStaticProps` for Dynamic Content
For pages that require dynamic content, avoid using `getStaticProps` as it generates static pages at build time. Instead, use `getServerSideProps` to ensure the data is always fresh.


```javascript
export async function getServerSideProps(context) {
  const res = await fetch("https://api.example.com/data");
  const data = await res.json();

  return {
    props: {
      data,
    },
  };
}
``` 
