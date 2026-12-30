/** Logs the output and simulates a network request. */
export async function send(output: unknown): Promise<void> {
  console.log(output);
  await new Promise((resolve) => setTimeout(resolve, 1000));
}
