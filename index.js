import fs from 'fs';
import path from 'path';

// Function to create a directory if it doesn't exist
const createDirectory = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

// Function to move files into appropriate folders based on their extension
const organizeFiles = (sourceDir) => {
    fs.readdir(sourceDir, (err, files) => {
        if (err) {
            console.error('Error reading the directory:', err);
            return;
        }

        files.forEach((file) => {
            const ext = path.extname(file).slice(1); // Get file extension
            const targetDir = path.join(sourceDir, ext); // Target directory name based on file extension

            createDirectory(targetDir); // Create target directory if it doesn't exist

            const oldPath = path.join(sourceDir, file);
            const newPath = path.join(targetDir, file);

            fs.rename(oldPath, newPath, (err) => {
                if (err) {
                    console.error('Error moving file:', err);
                    return;
                }
            });
        });
    });
}

// Directory you want to organize
const sourceDir = 'D:\\SigmaWebDev\\Node PlayGround\\this';
organizeFiles(sourceDir);
