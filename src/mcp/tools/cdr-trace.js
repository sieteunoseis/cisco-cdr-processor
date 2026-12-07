const { z } = require("zod");
const { traceCdr } = require("../../database/queries");

module.exports = {
  name: "cdr_trace",
  description:
    "Trace a specific call by globalcallid_callid. Returns all CDR legs, associated CMR quality records, and a ready-to-run cisco-dime SDL trace command.",
  inputSchema: z.object({
    call_id: z.string().describe("The globalcallid_callid value to trace"),
    callmanager_id: z
      .string()
      .optional()
      .describe(
        "globalcallid_callmanagerid of the call (from cdr_search results). Pass it whenever known: callid values repeat across CUCM nodes, so without it legs of unrelated calls can be returned",
      ),
  }),
  async handler(params, pool) {
    const result = await traceCdr(pool, params.call_id, params.callmanager_id);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  },
};
