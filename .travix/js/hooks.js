// travix js runner hooks: the tests talk to a local httpbin over HTTPS with a
// self-signed certificate, so the browser must accept it.
module.exports = {
	launchOptions: (opts) => Object.assign({}, opts, {
		acceptInsecureCerts: true,
		args: opts.args.concat(["--ignore-certificate-errors"]),
	}),
};
