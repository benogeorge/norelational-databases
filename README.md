# Lab 03: REST API with Express and MongoDB

This lab adds an Express REST API in front of MongoDB. The API lets the provided frontend create, view, update, and delete users and posts.

## Start

Make sure MongoDB is running on port `27017`, then install the backend dependencies:

```bash
cd backend
npm install
```

Add the sample data:

```bash
npm run seed
```

Start the server:

```bash
npm start
```

Open `frontend/index.html` in a browser.

## What to complete

Fill in the TODOs in:

- `backend/models/user.js`
- `backend/services/users.js`
- `backend/services/posts.js`
- `backend/seed.js`

The API should support:

| Action | Endpoint |
|---|---|
| List users or posts | `GET /users`, `GET /posts` |
| Get one item | `GET /users/:id`, `GET /posts/:id` |
| Create an item | `POST /users`, `POST /posts` |
| Update an item | `PUT /users/:id`, `PUT /posts/:id` |
| Delete an item | `DELETE /users/:id`, `DELETE /posts/:id` |

## Useful Mongoose methods

- `Model.find()` - list documents
- `Model.findById(id)` - find one document
- `Model.create(doc)` - create one document
- `Model.findByIdAndUpdate(id, update, { new: true })` - update and return a document
- `Model.findByIdAndDelete(id)` - delete and return a document

For post author fields, use `.populate("author", "name email avatar")`.

## Run the tests

```bash
npm test
```

## Automated updates and releases

Renovate checks backend dependencies weekly and can also be run manually from
the Actions tab. Updates are opened as pull requests against `03-restAPI`.

The Release workflow creates GitHub releases and version tags for
`03-restAPI` when conventional commits indicate a release:

- `fix: ...` creates a patch release.
- `feat: ...` creates a minor release.
- `feat!: ...` or a `BREAKING CHANGE:` footer creates a major release.
