import type { Client } from "@notionhq/client";

// @notionhq/client v5 removed `databases.query`. Queries now run against a
// database's data source, so resolve the database's first data source ID once
// and reuse it for the rest of the process.
const dataSourceIdCache = new Map<string, string>();

export const resolveDataSourceId = async (
	client: Client,
	databaseId: string
): Promise<string> => {
	const cached = dataSourceIdCache.get(databaseId);
	if (cached) return cached;

	const database = await client.databases.retrieve({ database_id: databaseId });
	if (!("data_sources" in database) || database.data_sources.length === 0) {
		throw new Error(`No data source found for Notion database ${databaseId}`);
	}

	const dataSourceId = database.data_sources[0].id;
	dataSourceIdCache.set(databaseId, dataSourceId);
	return dataSourceId;
};

type DataSourceQueryArgs = Omit<
	Parameters<Client["dataSources"]["query"]>[0],
	"data_source_id"
>;

// Drop-in replacement for the removed `client.databases.query({ database_id, ... })`.
export const queryDatabase = async (
	client: Client,
	databaseId: string,
	args: DataSourceQueryArgs = {}
) => {
	const data_source_id = await resolveDataSourceId(client, databaseId);
	return client.dataSources.query({ data_source_id, ...args });
};
