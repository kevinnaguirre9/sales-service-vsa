import { createContainer, asClass} from "awilix";

const container = createContainer().createScope();

container.loadModules([
    ['src/*.js', asClass],
]);

module.exports = container;