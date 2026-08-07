# Day 17 Reflection

## Which screen was hardest and why?

The Timesheet Entry screen was the most challenging because it required multiple controlled inputs, client-side validation, and proper state management. Ensuring all validation rules were applied correctly took the most effort.

## Did my Week 2 skills hold up?

Yes. The React, Next.js, TypeScript, and component-based development skills learned in Week 2 helped me build the frontend efficiently. Using hooks, routing, and reusable components made the implementation easier.

## Did AI drift from the spec?

AI provided useful code suggestions, but I carefully verified the output against the project requirements. I ensured that the validation rules, screen structure, and TypeScript types matched the specification before using the code.



# Day 18 Reflection

## 1. What broke when I connected front to back, and how did I fix it?

While integrating the frontend with the backend, I faced issues with CORS, JWT authentication, and protected API routes. I fixed these problems by enabling CORS in the Express server, sending the JWT token in the Authorization header, and validating the token before accessing protected endpoints.

---

## 2. How does the whole application fit together now?

The application now works as a complete end-to-end system. The user logs in, receives a JWT token, and uses it to access protected APIs. The frontend communicates with the Express backend, which retrieves and stores data in Supabase. This allows authenticated users to manage projects, tasks, and timesheet entries securely.

---

## 3. Did AI forget the authentication header or error handling?

Yes. Some AI-generated examples initially missed the Authorization header or did not include proper loading and error handling. I verified the code before using it, ensured the JWT token was sent correctly, and added loading and error states to improve the user experience.

---

## What I Learned Today

* How frontend and backend communicate using REST APIs.
* How JWT authentication protects API endpoints.
* How to connect Next.js with an Express backend.
* How to use Supabase as the project database.
* How to debug integration issues such as CORS and authentication.
* The importance of environment variables for protecting sensitive information.

---

## Challenges Faced

* CORS configuration
* JWT token validation
* API integration
* Route protection
* Backend debugging

---

## Outcome

I successfully completed the backend integration, connected the frontend with protected APIs, and built an end-to-end workflow where authenticated users can access application features securely.
