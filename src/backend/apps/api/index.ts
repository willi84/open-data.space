import { FS } from '@robert.tools/fs';
import { LOG } from '@robert.tools/log';
import { GOOGLE } from '@robert.tools/google';

const KEY_SOURCES = '1CqiEpiDoJorTl_B7Gpknf3Y5kPfb87kYT4NsyrZFStY';
const NAME_SOURCES = 'sources';

// getting tab data from a Google Sheet
const tabData = GOOGLE.getTabData(KEY_SOURCES, NAME_SOURCES);

const reusult = { data: tabData, lastModified: new Date().toISOString() };
FS.writeFile('src/_data/sources.json', JSON.stringify(reusult, null, 2));

LOG.OK('Sources JSON file written successfully.');
