# Bajaj Finserv REST API

A REST API that processes arrays and returns categorized data including numbers, alphabets, special characters, and various calculations.

## Features

- **POST /bfhl** endpoint that processes input arrays
- Categorizes data into even numbers, odd numbers, alphabets, and special characters
- Calculates sum of all numbers
- Generates concatenated string with alternating caps in reverse order
- Generates user ID with current date format
- Comprehensive error handling and validation

## API Endpoint

- **Method**: POST
- **Route**: `/bfhl`
- **Status Code**: 200 (success)

## Request Format

```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

## Response Format

```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd bajaj-finserv-api
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will start on port 3000 (or the port specified in the PORT environment variable).

## Local Testing

You can test the API locally using tools like Postman, cURL, or any HTTP client:

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

## Deployment

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to configure your project.

### Option 2: Railway

1. Push your code to GitHub
2. Connect your GitHub repository to Railway
3. Deploy automatically

### Option 3: Render

1. Push your code to GitHub
2. Create a new Web Service on Render
3. Connect your GitHub repository
4. Set build command: `npm install`
5. Set start command: `npm start`

## Environment Variables

- `PORT`: Server port (default: 3000)

## Customization

Before deploying, update the following in `server.js`:

- `fullName`: Your actual full name (for user_id generation)
- `email`: Your actual email address
- `roll_number`: Your actual roll number

## Error Handling

The API includes comprehensive error handling:

- Input validation
- Try-catch blocks for all operations
- Proper HTTP status codes
- Descriptive error messages

## Testing Examples

### Example A
Input: `["a", "1", "334", "4", "R", "$"]`
Expected sum: 339

### Example B
Input: `["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]`
Expected sum: 103

### Example C
Input: `["A", "ABcD", "DOE"]`
Expected sum: 0

## License

MIT

## Author

[Your Name]
