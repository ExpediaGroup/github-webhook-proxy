export const VALID_INSTALLATION_REPOSITORIES_PAYLOAD = {
  action: "added",
  installation: {
    id: 123456789,
    account: {
      login: "ExampleOrg",
      id: 103291641,
      type: "Organization",
    },
    repository_selection: "all",
    app_slug: "example-app",
  },
  repository_selection: "all",
  repositories_added: [
    {
      id: 987654321,
      name: "example-repo",
      full_name: "ExampleOrg/example-repo",
      private: true,
    },
  ],
  repositories_removed: [],
  requester: null,
  sender: {
    login: "example-app[bot]",
    id: 1234,
    type: "Bot",
  },
};
