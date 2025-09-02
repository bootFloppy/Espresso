const { SlashCommandBuilder, inlineCode } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('this is not rhythm heaven'),
	async execute(interaction) {
		const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
		interaction.editReply(`\n:ping_pong: ${inlineCode(sent.createdTimestamp - interaction.createdTimestamp+"ms")}`);
	}
};