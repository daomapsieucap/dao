const sign = "\n\n\nThank you!";

const mail = {
    hello: {
        subject: "Hello from your site",
        body: `Hi Dao,\n\nI came across your site and wanted to say hello.\n\nWhat I'm working on or thinking about:${sign}`,
    },
    portfolio: {
        subject: "Portfolio request from your site",
        body: `Hi Dao,\n\nI'd like a look at your offline portfolio.\n\nWhy I'm asking:${sign}`,
    },
    idea: {
        subject: "I have an idea that needs building",
        body: `Hi Dao,\n\nI have a WordPress project in mind.\n\nThe idea:\n\n\nRough timeline:\n\n\nBudget, if I have one:${sign}`,
    },
};

export type MailKind = keyof typeof mail;
export default mail;
