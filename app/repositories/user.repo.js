import User from "../models/user.model.js";
import fs from "fs";
import { spawn } from "child_process";
import path from "path";

export const findUser = async (filter, options = {}) => {
    try {
        const query = User.findOne(filter);
        if (options.lean) query.lean();
        return await query.exec();
    } catch (err) {
        console.log(err);
        throw new Error("Error! ", { cause: err });
    }
};

export const findUsers = async (filter, options = {}) => {
    try {
        const orOptions = [];
        if (filter.search) {
            orOptions.push(
                { email: RegExp(filter.search) },
                { firstName: RegExp(filter.search) },
                { lastName: RegExp(filter.search) }
            );
            const query = {};
            query.$or = orOptions;
            console.log(query, { ...options });
            return await User.paginate(query, { ...options });
        }
        console.log(filter, { ...options });
        return await User.paginate(filter, { ...options });
    } catch (err) {
        console.log(err);
        throw new Error("Error! ", { cause: err });
    }
};

export async function downloadVideo(videoURL, downloadDir = "./downloads") {
    return new Promise((resolve, reject) => {
        if (!videoURL || videoURL.trim() === "") return false;

        if (!fs.existsSync(downloadDir))
            fs.mkdirSync(downloadDir, { recursive: true });

        console.log("Starting download with yt-dlp...");

        const outputTemplate = path.resolve(downloadDir, "%(title)s.%(ext)s");

        const yt = spawn("yt-dlp", [
            videoURL,
            "-f",
            "bestvideo+bestaudio/best", // best video + audio
            "--merge-output-format",
            "mp4", // merge into MP4
            "--recode-video",
            "mp4", // force container
            "--audio-format",
            "aac", // force AAC audio
            "--audio-quality",
            "0", // best audio
            "--ffmpeg-location",
            "C:\\Windows", // path to ffmpeg.exe
            "--no-cache-dir", // fresh download
            "--js-runtimes",
            "node", // Node.js for SABR streaming
            "--newline", // line-by-line output for progress
            "-o",
            outputTemplate,
        ]);

        yt.stdout.on("data", (data) => {
            const line = data.toString().trim();

            if (line.startsWith("[download]")) {
                const match = line.match(/(\d+\.\d+)%/);
                if (match) console.log(`Progress: ${match[1]}%`);
                else console.log(line);
            } else if (
                line.startsWith("[Merger]") ||
                line.startsWith("[ffmpeg]")
            ) {
                console.log(line);
            }
        });

        yt.stderr.on("data", (data) => {
            console.error(data.toString());
        });

        yt.on("close", (code) => {
            if (code === 0) {
                const files = fs.readdirSync(downloadDir);
                const mp4File = files.find((f) => f.endsWith(".mp4"));
                if (mp4File) {
                    console.log("✅ Download complete:", mp4File);
                    resolve(path.resolve(downloadDir, mp4File));
                } else {
                    reject(
                        new Error("Download finished but MP4 file not found.")
                    );
                }
            } else {
                reject(new Error(`yt-dlp exited with code ${code}`));
            }
        });
    });
}
