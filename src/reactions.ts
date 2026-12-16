import type { Message, MessageReaction } from 'discord.js';
import type { Logger } from './logger';
import { deleteAfter, ERROR_LIFETIME_MS, NOTICE_LIFETIME_MS } from './pdf';

const activeReactions = new Map<string, { count: number; reaction: Promise<MessageReaction | void> }>();

export const holdReaction = async (message: Message, emoji: string, log: Logger) => {
	const key = `${message.id}:${emoji}`;
	let entry = activeReactions.get(key);
	if (!entry) {
		const reaction = message.react(emoji).catch((err) => {
			log.warn({ err, emoji }, 'failed to add reaction');
		});
		entry = { count: 0, reaction };
		activeReactions.set(key, entry);
	}
	entry.count++;
	const reaction = await entry.reaction;
	return async () => {
		if (--entry.count === 0) {
			activeReactions.delete(key);
			await reaction?.users.remove().catch((err) => {
				log.warn({ err, emoji }, 'failed to remove reaction');
			});
		}
	};
};

export const showResult = async (message: Message, succeeded: boolean, log: Logger) => {
	const release = await holdReaction(message, succeeded ? '✅' : '❌', log);
	deleteAfter(succeeded ? NOTICE_LIFETIME_MS : ERROR_LIFETIME_MS, release);
};
