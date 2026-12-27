(() => {
    const {get_or_direct, open_registry} = global.utils

    ServerEvents.afterRecipes(() => {
        const $dimensions = open_registry("minecraft:dimension")

        const $shroud = $dimensions.get("shroud:shroud")

        const shroud_settings_value = $shroud.generator().settings.value()
        shroud_settings_value.defaultFluid.Name = "create_deep_dark:molten_echo"
        $shroud.generator().settings.setValue(shroud_settings_value)

        //$shroud.defaultFluid("create_deep_dark:molten_echo")
    })
})()
