# 📚 Qura Posts API Documentation

## Base URL
```
http://localhost:1000
```

## API Endpoints

### 📖 Posts

#### Get All Posts
```http
GET /posts
```
**Description**: Retrieve all posts and display them in a web interface.

**Response**: HTML page with all posts in card layout

**Example**:
```bash
curl http://localhost:1000/posts
```

---

#### Get Single Post
```http
GET /posts/:id
```
**Description**: Retrieve and display a specific post by ID.

**Parameters**:
- `id` (string, required): UUID of the post

**Response**: HTML page with post details

**Example**:
```bash
curl http://localhost:1000/posts/123e4567-e89b-12d3-a456-426614174000
```

**Error Responses**:
- `404 Not Found`: Post not found

---

#### Create New Post Form
```http
GET /posts/new
```
**Description**: Display form for creating a new post.

**Response**: HTML form for post creation

**Example**:
```bash
curl http://localhost:1000/posts/new
```

---

#### Create New Post
```http
POST /posts
```
**Description**: Create a new post with username and content.

**Request Body** (application/x-www-form-urlencoded):
```
username=john_doe&content=Hello%20World!
```

**Parameters**:
- `username` (string, required): Author's username
- `content` (string, required): Post content

**Response**: Redirect to `/posts`

**Example**:
```bash
curl -X POST http://localhost:1000/posts \
  -d "username=john_doe&content=Hello World!"
```

---

#### Edit Post Form
```http
GET /posts/:id/edit
```
**Description**: Display form for editing an existing post.

**Parameters**:
- `id` (string, required): UUID of the post

**Response**: HTML form pre-filled with post data

**Example**:
```bash
curl http://localhost:1000/posts/123e4567-e89b-12d3-a456-426614174000/edit
```

**Error Responses**:
- `404 Not Found`: Post not found

---

#### Update Post
```http
PATCH /posts/:id
```
**Description**: Update content of an existing post.

**Parameters**:
- `id` (string, required): UUID of the post

**Request Body** (application/x-www-form-urlencoded):
```
content=Updated%20content%20here
```

**Form Method Override**: Use `POST` with `_method=PATCH`
```html
<form method="post" action="/posts/:id?_method=PATCH">
  <textarea name="content">Updated content</textarea>
  <button type="submit">Update</button>
</form>
```

**Response**: Redirect to `/posts`

**Example**:
```bash
curl -X PATCH http://localhost:1000/posts/123e4567-e89b-12d3-a456-426614174000 \
  -d "content=Updated content here"
```

**Error Responses**:
- `404 Not Found`: Post not found

---

#### Delete Post
```http
DELETE /posts/:id
```
**Description**: Delete a specific post by ID.

**Parameters**:
- `id` (string, required): UUID of the post

**Form Method Override**: Use `POST` with `_method=DELETE`
```html
<form method="post" action="/posts/:id?_method=DELETE">
  <button type="submit">Delete</button>
</form>
```

**Response**: Redirect to `/posts`

**Example**:
```bash
curl -X DELETE http://localhost:1000/posts/123e4567-e89b-12d3-a456-426614174000
```

**Error Responses**:
- `404 Not Found`: Post not found

---

## Data Models

### Post Object
```javascript
{
  "id": "123e4567-e89b-12d3-a456-426614174000",  // UUID (auto-generated)
  "username": "john_doe",                         // String (required)
  "content": "This is my first post!"            // String (required)
}
```

## HTTP Status Codes

| Code | Description |
|------|-------------|
| `200` | OK - Request successful |
| `302` | Found - Redirect response |
| `404` | Not Found - Post doesn't exist |
| `500` | Internal Server Error |

## Error Handling

When a post is not found, the API returns:
```
404 Not Found
Content: "Post not found"
```

## Rate Limiting
Currently no rate limiting is implemented.

## Authentication
Currently no authentication is required.

## CORS
CORS is not configured. The API accepts requests from the same origin only.

## Method Override
The API uses `method-override` middleware to support PATCH and DELETE methods through forms:

```html
<!-- For PATCH requests -->
<form method="post" action="/posts/:id?_method=PATCH">
  <!-- form content -->
</form>

<!-- For DELETE requests -->
<form method="post" action="/posts/:id?_method=DELETE">
  <!-- form content -->
</form>
```

## Testing with Postman

### Collection Setup
1. Create new collection: "Qura Posts API"
2. Set base URL: `http://localhost:1000`

### Example Requests

#### 1. Get All Posts
- Method: GET
- URL: `{{baseUrl}}/posts`

#### 2. Create Post
- Method: POST
- URL: `{{baseUrl}}/posts`
- Headers: `Content-Type: application/x-www-form-urlencoded`
- Body: `username=testuser&content=Test post content`

#### 3. Update Post
- Method: PATCH
- URL: `{{baseUrl}}/posts/{{postId}}`
- Headers: `Content-Type: application/x-www-form-urlencoded`
- Body: `content=Updated content`

#### 4. Delete Post
- Method: DELETE
- URL: `{{baseUrl}}/posts/{{postId}}`

## SDK / Client Libraries

### JavaScript (Fetch API)
```javascript
// Get all posts
fetch('http://localhost:1000/posts')
  .then(response => response.text())
  .then(html => console.log(html));

// Create new post
fetch('http://localhost:1000/posts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  body: 'username=john&content=Hello World!'
})
.then(response => console.log(response.status));
```

### Node.js (Axios)
```javascript
const axios = require('axios');

// Create new post
axios.post('http://localhost:1000/posts', 
  'username=john&content=Hello World!',
  {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    }
  }
)
.then(response => console.log(response.status));
```

## Changelog

### v1.0.0 (October 2025)
- Initial release
- Complete CRUD operations
- Modern UI with glass morphism design
- Error handling
- UUID support
- Method override for REST compliance

---

*API Documentation for Qura Posts REST API v1.0.0*