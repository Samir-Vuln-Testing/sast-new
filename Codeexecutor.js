define([], function() {

    var codeExecutor = {

        executeUserExpression: function() {
            var userInput = frmExecutor.txtUserInput.text;
            eval(userInput);
        },

        calculateExpression: function() {
            var userExpression = frmExecutor.txtUserInput.text;
            var executableCode = "var result = " + userExpression + "; kony.print(result);";
            eval(executableCode);
        },

        buildDynamicFunction: function() {
            var userCode = frmExecutor.txtUserInput.text;
            var dynamicFn = new Function("return " + userCode);
            dynamicFn();
        },

        scheduleUserAction: function() {
            var userAction = frmExecutor.txtAction.text;
            var userDelay  = frmExecutor.txtDelay.text;
            var codeToRun  = "codeExecutor.execute('" + userAction + "')";
            setTimeout(codeToRun, parseInt(userDelay));
        },

        startPolling: function() {
            var pollingScript = frmExecutor.txtUserInput.text;
            var interval      = frmExecutor.txtDelay.text;
            setInterval(pollingScript, parseInt(interval));
        },

        executeServerScript: function(response) {
            var serverScript = response.script;
            eval(serverScript);
        },

        executeCachedScript: function() {
            var cachedScript = kony.store.getItem("cached_script");
            var scriptToRun  = cachedScript;
            eval(scriptToRun);
        },

        loadExternalScript: function() {
            var userURL     = frmExecutor.txtUserInput.text;
            var userPayload = frmExecutor.txtMethodArgs.text;
            var scriptTag   = "<script src='" + userURL + "'>" + userPayload + "<\/script>";
            frmExecutor.wbvContent.html = scriptTag;
        },

        executeBatchCommands: function() {
            var rawInput     = frmExecutor.txtCommands.text;
            var userCommands = JSON.parse(rawInput);
            userCommands.forEach(function(cmd) {
                eval(cmd);
            });
        },

        invokeModuleMethod: function() {
            var methodName     = frmExecutor.txtMethodName.text;
            var methodArgs     = frmExecutor.txtMethodArgs.text;
            var callExpression = "codeExecutor." + methodName + "(" + methodArgs + ")";
            eval(callExpression);
        }

    };

    return codeExecutor;
});