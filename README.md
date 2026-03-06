# Node.js with AWS DynamoDB & S3

A web application for managing academic subjects using Node.js, Express, AWS DynamoDB for database storage, and AWS S3 with CloudFront for image hosting.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete subjects
- **Image Upload**: Upload subject images to AWS S3
- **CloudFront CDN**: Serve images through AWS CloudFront for faster delivery
- **DynamoDB Storage**: Store subject data in AWS DynamoDB NoSQL database
- **Responsive UI**: Clean interface using EJS templates and Bootstrap

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: AWS DynamoDB
- **File Storage**: AWS S3
- **CDN**: AWS CloudFront
- **Template Engine**: EJS
- **File Upload**: Multer
- **Environment Variables**: dotenv
- **AWS SDK**: aws-sdk v2

## Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- npm or yarn
- AWS Account with:
  - IAM user with DynamoDB and S3 permissions
  - DynamoDB table named "Subjects" with:
    - Partition key: `id` (String)
    - Sort key: `name` (String)
  - S3 bucket created
  - CloudFront distribution (optional but recommended)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nodejs_dynamoDB_s3
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
REGION=your-aws-region
ACCESS_KEY_ID=your-access-key-id
SECRET_ACCESS_KEY=your-secret-access-key
BUCKET_NAME=your-s3-bucket-name
CLOUDFRONT_URL=https://your-cloudfront-url.cloudfront.net
```

4. Start the development server:
```bash
npm start
```

5. Open your browser and navigate to:
```
http://localhost:3000/subjects
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REGION` | AWS region where your resources are located | `ap-southeast-1` |
| `ACCESS_KEY_ID` | AWS IAM user access key ID | `AKIAIOSFODNN7EXAMPLE` |
| `SECRET_ACCESS_KEY` | AWS IAM user secret access key | `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY` |
| `BUCKET_NAME` | S3 bucket name for storing images | `my-subjects-bucket` |
| `CLOUDFRONT_URL` | CloudFront distribution URL | `https://d3vzynumb1h4ui.cloudfront.net` |

## Project Structure

```
nodejs_dynamoDB_s3/
├── controllers/
│   └── subjectController.js    # Business logic for subjects
├── middleware/
│   └── upload.js                # Multer configuration for file uploads
├── models/
│   └── subject.js               # DynamoDB model for subjects
├── routes/
│   ├── router.js                # Main router
│   └── subject.route.js         # Subject routes
├── services/
│   └── file.service.js          # S3 file upload service
├── utils/
│   ├── aws-helper.js            # AWS SDK configuration
│   └── validate.js              # Input validation
├── views/
│   ├── index.ejs                # Home page with subject list
│   ├── edit.ejs                 # Edit subject page
│   └── index.css                # Styles
├── .env                         # Environment variables (not in git)
├── .gitignore                   # Git ignore file
├── index.js                     # Application entry point
└── package.json                 # Project dependencies

```

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/subjects` | Display all subjects |
| GET | `/subjects/:id` | Display edit form for a specific subject |
| POST | `/subjects` | Create a new subject |
| POST | `/subjects/update/:id` | Update an existing subject |
| POST | `/subjects/delete/:id` | Delete a subject |

## Subject Schema

```javascript
{
  id: String,         // UUID (automatically generated)
  name: String,       // Subject name
  type: String,       // Subject type
  semester: String,   // Semester
  faculty: String,    // Faculty/Department
  image: String       // Image URL (CloudFront URL)
}
```

## Usage

### Creating a Subject
1. Navigate to the home page
2. Fill in the form with subject details
3. Upload an image
4. Click "Thêm môn học" (Add Subject)

### Editing a Subject
1. Click the "Edit" button on any subject
2. Modify the subject details
3. Optionally upload a new image
4. Click "Save Changes"

### Deleting a Subject
1. Click the "Delete" button on any subject
2. The subject will be removed from DynamoDB

## AWS DynamoDB Table Setup

Create a table with the following configuration:

- **Table name**: `Subjects`
- **Partition key**: `id` (String)
- **Sort key**: `name` (String)
- **Billing mode**: On-demand or Provisioned (as per your needs)

## IAM Permissions Required

Your IAM user needs the following permissions:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:PutItem",
        "dynamodb:GetItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem",
        "dynamodb:Scan",
        "dynamodb:Query"
      ],
      "Resource": "arn:aws:dynamodb:REGION:ACCOUNT_ID:table/Subjects"
    },
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject"
      ],
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    }
  ]
}
```

## Troubleshooting

### Images not loading
- Ensure CloudFront URL ends with `/` or the code handles URL concatenation correctly
- Check S3 bucket permissions and CloudFront distribution settings
- Verify the image was uploaded successfully to S3

### DynamoDB errors
- Verify table name matches "Subjects"
- Check IAM permissions
- Ensure partition key and sort key are configured correctly

### Connection errors
- Verify AWS credentials in `.env` file
- Check AWS region is correct
- Ensure IAM user has necessary permissions

## License

ISC

## Author

Your Name

---

**Note**: Never commit your `.env` file to version control. Make sure `.env` is listed in `.gitignore`.
