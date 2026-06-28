import Url from "../models/url.mjs";
import { nanoid } from "nanoid";

export const createUrl = async (req, res) => {
    const { longUrl } = req.body;

    const shortId = nanoid(7);

    const url = await Url.create({
        shortId,
        longUrl,
    });

    res.json(url);
};

export const redirectUrl = async (req, res) => {
    const { shortId } = req.params;

    const url = await Url.findOne({ shortId });

    if (!url) {
        return res.status(404).json({
            message: "URL not found",
        });
    }

    url.clicks++;
    await url.save();

    res.redirect(url.longUrl);
};