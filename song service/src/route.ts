import express from "express";
import {
	getAllAlbums,
	getAllSongs,
	getAllSongsOfAlbum,
	getASong,
} from "./controller.js";

const router = express.Router();

router.get("/album/all", getAllAlbums);
router.get("/song/all", getAllSongs);
router.get("/album/:id", getAllSongsOfAlbum);
router.get("/song/:id", getASong);

export default router;
