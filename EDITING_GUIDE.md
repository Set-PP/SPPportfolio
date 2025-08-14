# Portfolio Website - Easy Editing Guide

## How to Edit Your Portfolio Content

All the text and images on your portfolio website can be easily edited by changing the values in one file: `client/src/config/profile.ts`

## Quick Start

1. Open the file: `client/src/config/profile.ts`
2. Edit any text, images, or information you want to change
3. Save the file - your website will automatically update!

## What You Can Edit

### Personal Information
- **Name**: Change "Set P." to your name
- **Title**: Update your professional title
- **Location**: Your location
- **Rate**: Your hourly rate
- **Availability**: How many hours you work per week
- **Profile Image**: Replace with your own photo URL

### Profile Photo
To use your own photo:
1. Upload your photo to the `attached_assets` folder
2. Replace the `profileImage` URL with: `"@assets/your-photo-name.jpg"`
3. Or use any web URL to an image

### Section Content
You can edit all sections:
- **Hero Section**: Main headline and description
- **About**: Education, languages, experience
- **Services**: Your service offerings and descriptions
- **Portfolio**: Project titles, descriptions, and images
- **Skills**: Technical skills and proficiency levels
- **Employment History**: Job titles, companies, dates, descriptions
- **Contact**: Contact information and form settings

### Project Images
For portfolio projects:
1. Upload images to `attached_assets` folder
2. Update image URLs in the portfolio projects section
3. Or use web URLs to images

## Example Changes

### Change Your Name
```typescript
personal: {
  name: "Your Name", // Change this
  title: "Your Professional Title", // And this
  // ... rest stays the same
}
```

### Update Profile Photo
```typescript
personal: {
  // ... other fields
  profileImage: "@assets/my-photo.jpg", // Your uploaded photo
  // or
  profileImage: "https://your-photo-url.com/photo.jpg", // Web URL
}
```

### Add New Portfolio Project
```typescript
portfolio: {
  projects: [
    // ... existing projects
    {
      title: "Your New Project",
      description: "Description of your project",
      image: "@assets/project-photo.jpg",
      tags: ["Tag1", "Tag2", "Tag3"]
    }
  ]
}
```

## Tips

- **Auto-reload**: The website updates automatically when you save changes
- **Images**: You can use web URLs or upload files to `attached_assets`
- **Text**: All text content is easily editable in the config file
- **Structure**: Don't change the structure, just the values
- **Backup**: Keep a copy of your changes in case you need to restore them

## Need Help?

If you need to add more sections or make structural changes, just ask! The configuration system makes it easy to update content without touching the code.