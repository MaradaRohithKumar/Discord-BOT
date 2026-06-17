require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const mongoose = require("mongoose");
const shortid = require("shortid");

const URL = require("./models/url");

mongoose.connect("mongodb://127.0.0.1:27017/short-url")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]
});

client.on("messageCreate", async (message) => {
    if(message.author.bot) return;
    if (message.content.startsWith("create ")) {

        const originalURL = message.content.split("create ")[1];

        const shortId = shortid.generate();

        await URL.create({
            shortId,
            redirectURL: originalURL,
            visitHistory: [],
        });

        return message.reply({
            content: `Short URL Created: http://localhost:8000/${shortId}`,
        });
    }
    message.reply({
        content: "Hi From Bot",
    });
});

client.on("interactionCreate", (interaction) => {
    console.log(interaction);
    interaction.reply("Pong!!");
});

client.login(process.env.DISCORD_TOKEN);