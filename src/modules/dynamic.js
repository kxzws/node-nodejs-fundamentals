const dynamic = async () => {
  // Write your code here
  // Accept plugin name as CLI argument
  // Dynamically import plugin from plugins/ directory
  // Call run() function and print result
  // Handle missing plugin case

  const pluginName = process.argv[2];

  try {
    const module = await import(`./plugins/${pluginName}.js`);

    console.log(module.run());
  } catch {
    throw Error("Plugin not found");
  }
};

await dynamic();
