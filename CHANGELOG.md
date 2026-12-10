# Changelog

## [3.5.0](https://github.com/abner-augusto/UFCIM-FRONT3D/compare/v3.4.0...v3.5.0) (2026-12-10)


### Features

* **air-quality:** compact popup line with bands, and level-colored history ([bc039c7](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/bc039c7d2c8bfff6327f83a7016e2aeb76b089e3))
* **air-quality:** export the room's sensor history as CSV for professors and staff ([4867c46](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4867c46331af3a66f72b031ff7be2e40e20192e2))
* **air-quality:** show the room's air quality in the popup ([e1322f3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e1322f3fc9afbb7935ac30810e536054c10fd6d3))
* **audit-logs:** add staff-only action history view ([ad9c0d9](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ad9c0d94022f233ecd40c1616d74e9805c9ae670)), closes [#60](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/60)
* **auth:** replace invite password confirmation with visibility toggle ([4cd5c47](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4cd5c47f8c9efe43e9a7253e9664f8436574d9ac)), closes [#64](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/64)
* **forms:** use Intl.RelativeTimeFormat and style user-invalid fields ([82e3ca6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/82e3ca68710bdbbbfa99d2cf79f22b8638e75bc6)), closes [#63](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/63)
* lote 15/11 — 12 tickets (reservas da unidade, histórico, overlays, visual, PWA) ([f22db2f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f22db2f4865a151699b4f19d2baa020d4f0ff98b))
* **maintenance:** show resolution date on resolved and dismissed tickets ([f5240b1](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f5240b1b526acbd90f1616c5e12bb01d7f1d706a)), closes [#26](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/26)
* **navigation:** support global back navigation across overlays and viewer popups ([2829878](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2829878ff23a37abce6fdc26b706116e51ec675e))
* **navigation:** Voltar global fecha overlays e anda pelas salas da maquete ([93009c0](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/93009c046e248b3e7292788946e924ad0cdc1ac1))
* **overlays:** confirm before discarding dirty form overlays ([4cdcbcd](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4cdcbcd85651873fded200ffd15c5401f9af2e55)), closes [#57](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/57)
* **overlays:** dismiss overlays on Android back via CloseWatcher ([9692eab](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9692eab4b193df9aec018018f4705743c740dd30)), closes [#61](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/61)
* **pwa:** add install app prompt and menu triggers ([e3e2a25](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e3e2a25def1c31918b33e5fcca8afe87aef87c98)), closes [#62](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/62)
* **reservations:** add staff-only unit reservations view ([3268ef0](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3268ef02e6dd9e8322e6de92d3a629019fc4aa25)), closes [#30](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/30)
* **reservations:** allow staff to edit or remove requester in edit tray ([cbcd7f0](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cbcd7f0e15133a790a7f7b23230f01d931e70389)), closes [#27](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/27)
* **reservations:** raise description limit to 300 chars with counter ([bf77512](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/bf775124ea7022c2e3ce9756fb644ecc8cb37fdc)), closes [#28](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/28)
* web platform audit — PWA, security, campus time, 3D viewer, accessibility and forms ([#44](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/44)–[#55](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/55)) ([371515f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/371515ff4512c6757e5a59d5b8a8018a318051e1))


### Bug Fixes

* **a11y:** address overlay and keyboard review ([6ad45bb](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6ad45bb2a78c8b371199d05cde63c8431941372c))
* **a11y:** improve form validation and labels ([23a8af2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/23a8af22e44dcd33c223ca513753d23328771b65))
* **a11y:** improve navigation overlays and tables ([d47b88f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d47b88fb2871a431c9192767f88c7095ad3b67b8))
* allow early theme script in CSP ([7772fb8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/7772fb8c5c69b15992e04c4cdaf15ef0e56e72c7))
* follow system theme safely on startup ([2d95441](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2d95441fe8c6f91ea20134dd1fa4e0f7aef0aaf4))
* **forms:** address validation review ([8e6d874](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/8e6d87429306b827d5453e1ca7bde7b5468ff360))
* harden asset headers and defer Turnstile ([ffbab6a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ffbab6ad67c982d318aacc0309b35b3804d06232))
* melhorar acessibilidade na navegação ([d07c88f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d07c88f7ea7c1a2c558bbb241ebae60a90426c84))
* **navigation:** harden overlay back stack, multi-space close, fullscreen, and reload trap ids ([71198d7](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/71198d74ce59b6e2d87efc2854bd77043b7b3321))
* preservar foco e hidratação ao navegar ([e2c7c7b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e2c7c7bc4053dcd2396daa9a55b7a50a03213cdd))
* preserve focus outlines in high contrast ([ff55e6f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ff55e6f2a1d9437aab7f111b5120590fef78057d))
* **pwa:** clear API caches on logout and correct precache ([8d2525d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/8d2525d1d49450561de3e94b5a816dc9e5efb6e6))
* **reports:** harden report views against worst-case data and add dev break-ui fixtures ([053e964](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/053e964abe8386be82aa39da3f11d88b6a5d25d5))
* **reservations:** keep ongoing slots bookable ([4dcd214](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4dcd21422d5bc8df737ddb484447dab9bf772d2d))
* **reservations:** use campus time across views and tests ([d11db32](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d11db32c173494d1590cffe32bdc63d433436ec9))
* **reservations:** use campus time for scheduling ([38cffc2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/38cffc23da7565ce6f60fc680e6e4e13d7336d5e))
* share Turnstile script loading across visits ([9cb1776](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9cb177630abbe5b1ddbb2c703291c316cd5141a1))
* **three:** call requestAnimationFrame unbound in RenderScheduler ([ffc51c6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ffc51c6aa7cdd42509dcf1824a387e6959aa69f8)), closes [#52](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/52)
* **three:** dispose pending camera and load work ([69af4cc](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/69af4cc35be35396132e9590666a651491ddaaec))
* **three:** keep camera animation active under overlays ([c9e30fc](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c9e30fc584621ae0084e960220deaafd27a39f8b))
* **ui:** eliminate layout shifts and make overlay animations interruptible ([3b3d672](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3b3d67210342edab63e65321081667b03a111f01))
* **ui:** eliminate layout shifts, make overlays interruptible, and harden report views ([5b165be](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5b165beec9d63205a0ed9440d75bc8c5eaaea380))
* **ui:** improve contrast, text scaling and reduced-motion support ([cb2a5f1](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cb2a5f1aa7f7241ee453aa6ef9ada564bc1f9495)), closes [#56](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/56)
* **ui:** split field border token from input background ([de12b9b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/de12b9bdbb2d7d78ebca3410372cc93f68df25c3)), closes [#56](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/56)
* **ui:** wrap availability legend at large text sizes ([0e5a29b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0e5a29b6d760e42bbb328b293b5561e12e1ddd4a)), closes [#56](https://github.com/abner-augusto/UFCIM-FRONT3D/issues/56)
* **viewer:** ajustar popovers após revisão ([0ffaccf](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0ffaccf84bf185ea69be1d77407fc8f7853ddbef))
* **viewer:** atualizar disponibilidade sem buscas obsoletas ([93d7337](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/93d7337ec11cb6cc1c959d1cfbbda3337e86c614))
* **viewer:** atualizar pins carregados durante pintura ([67da9d6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/67da9d6f5b7e548767bdb9b1dc5775fb4d60b401))
* **viewer:** corrigir disponibilidade e revisão integrada ([eafcd94](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/eafcd94d9c84655690636439223db9873d016ca0))
* **viewer:** dispose Draco and guard unmount races ([46eec2c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/46eec2ce421eb37d64b5302ee0389da218a666c6))
* **viewer:** limitar buscas simultâneas de disponibilidade ([e52f9f3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e52f9f3a5569e8511b59a89ddcec283701066800))
* **viewer:** open the popup from the pin dot of a manifest-silent pin ([c02f1fa](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c02f1faad7d0e1460d06559b6bdebf39b618bebe))
* **viewer:** refresh the block summary card after a reservation ([eac5f14](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/eac5f14506f15dfc6c218d91c31f395fb96a3a23))
* **viewer:** restaurar foco ao abrir popovers ([a2cc830](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a2cc830f5fe9b55e6e31e5eed8ef40c18c1a9fb3))
* **viewer:** tornar controles acessíveis por teclado ([45fde2d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/45fde2df09a5fee1cfff0f584196c181d94b3cee))


### Performance Improvements

* **three:** render scene on demand ([68c0067](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/68c0067f983399c726a0e2efbd04d97cd9ba1f9e))
* **viewer:** reduzir trabalho de disponibilidade e rótulos ([6484b13](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6484b13c3d77c6b6b265d7d1df44182e65e0bad7))

## [3.4.0](https://github.com/abner-augusto/UFCIM-FRONT3D/compare/v3.3.0...v3.4.0) (2026-10-10)


### Features

* add equipment maintenance history report page (MEL-013) ([083895b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/083895b16f5f10d40e3c69497e09a6aafa840f8d))
* block room from a maintenance ticket card (MEL-021) ([cb9d772](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cb9d77289f1ea95d8bc58ec3dd1eb7c429aa5d72))
* focus a building by clicking it in the 3D viewer (MEL-002) ([d772a20](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d772a20d6fab836f5ec3c5932f6ea554d68feeed))
* lock blocking type to maintenance for maintenance role (MEL-016) ([f0b2789](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f0b278980fa1f7f12919fbb2dfacb52ce84a2c37))
* **MEL-008:** add role capability matrix and first-access hint storage ([0d03272](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0d03272b4184a8c16bd7b7a42cf9851e722fa01c))
* **MEL-008:** show role permissions in profile, tooltips and first-access hint ([b7fc69c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b7fc69c91faa922ba3653a987f6b3d32973052d3))
* **MEL-013:** list maintenance history in the role capability matrix ([27df1d3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/27df1d3403dcdd7af36b2898ef3001bcf531d72b))
* move blocking flow into contextual tray ([30658e8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/30658e8920a4439c9f10463390425b0d1edc8687))
* multi-day blocking flow with grouped my-blockings list (MEL-017) ([a99f770](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a99f77052c0e3b9122fc5fb439e650882f1b99ed))
* refresh pins after reservation return ([9242b43](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9242b4356b49b7756816d8577017788dc9131afa))
* **reservation:** restore recurring bookings in contextual tray ([43c5da3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/43c5da37cd559461e954639801f87f1e75ef8321))
* **reservations:** edit a reservation from Minhas Reservas (MEL-023) ([58fc6ef](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/58fc6efd39966a49e960eefc742877884e5b14fc))
* **reservations:** load every page of my reservations (MEL-022) ([365a75f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/365a75f110fcc0b231cf9bb3ae884c9638befa42))
* **reservations:** pick up to 3 weekdays for a recurring series ([2b22bbd](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2b22bbdaac7a3989a0a0b2cedd66f0cdf4316568))
* **reservations:** sort and filter my reservations (MEL-022) ([608f142](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/608f14276262c8f387f4d4d262e4e29bb50fcb6f))
* **reservations:** staff reserve on behalf of another person (MEL-025) ([4b77a6e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4b77a6e77eeb9a622d695d0d10ecce480286a303))
* room maintenance tickets by service category (MEL-026) ([5feea47](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5feea4771a60aa78b7420401e852704a0fd1f6f7))
* **schedule:** half-hour reservations and blockings with a 1-hour minimum (MEL-024) ([377e486](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/377e4867e3e1619bed9c68484c495d2669cea632))
* show open report status and hide report CTA in room popup (MEL-015) ([c32f3a6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c32f3a6ed780d9bf0c8f356bf93c44446781b93a))
* **viewer:** show next available pin availability ([3fea95d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3fea95d169b9df3c12ed829edd5975c18aa59bae))


### Bug Fixes

* address MEL-002 review on building click ([4f45d54](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4f45d54a8166d802656de395be3e656f46f43cd8))
* **blocking:** scroll the mobile blocking tray so the submit stays reachable ([cba587f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cba587ffe58be0a03c90a26cf33f923190514ad1))
* concluir correções do lote de QA ([09dba50](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/09dba500c4a2c70588cf70533c83e837f64c92ce))
* **MEL-008:** keep the storage guard free of comment false positives ([ec99cc5](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ec99cc515743fdfc69449fcc680401fb12c6a6d9))
* **MEL-020:** hide Minhas Reservas from maintenance in nav and route guard ([70749ac](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/70749ac399e93b3c4c92fcf09c1a9acfb2b5ff35))
* **my-reservations:** reforçar o destaque da reserva recém-criada ([ed428aa](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ed428aad184336211b4a4147857e88e5f5396516))
* **period:** unificar limites com TIME_SLOT_RANGES ([941e833](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/941e833056e37853ae9f9b2cafb2e01760ec0831))
* **reports:** contar apenas salas com reservas em "Salas Usadas" ([ca5a5eb](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ca5a5eb9e7c0b36b12ff5e12bac729a546bf8dc5))
* **reservation-tray:** pré-selecionar o trecho ainda reservável do intervalo ([2ccbcda](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2ccbcdafb8fdc7504529ebef8524de7a772b25fa))
* **reservations:** show description in my reservations (BUG-018) ([53fa6c6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/53fa6c673fdf7433df8d0cdc4a7ba48450157c2e))
* **router:** aplicar guard de papéis após restaurar a sessão e proteger rotas de bloqueio ([3620645](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3620645b19486e4a977fe5bf4cb31f7d0d409e50))
* **schedule:** unique recurring time ids and a scrollable mobile tray (MEL-024) ([25b465c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/25b465ce6bd37674cc122719cdb6667bc1bcfd80))
* **trays:** pad the mobile reservation and blocking drawers with utilities ([165f798](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/165f79847449af24017270b2dedd8033813eff1c))
* **types:** sincronizar contrato de usuário e notificações ([93da97d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/93da97d55bc0118dbfb3dc8fbc7081e7c76f65bc))
* **ui:** centralizar rótulos de localização ([dc3a1f1](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/dc3a1f15b1d69ff8c21d69ac3e0c4a57c68a7065))
* **viewer:** descartar cargas de GLB que resolvem após o dispose ([6a9d6c2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6a9d6c2b1c480e673de1b6d2581fe8779034aa5c))
* **viewer:** igualar enquadramento do deep-link ao clique no pin ([1603ee3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1603ee339087d1f444a36ccac1f85790a8563da2))

## [3.3.0](https://github.com/abner-augusto/UFCIM-FRONT3D/compare/v3.2.0...v3.3.0) (2026-07-02)


### Features

* add loading skeletons and viewer load indicators ([9609bb7](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9609bb7d32d0fcc48816229224156025c5611c0a))
* add natural motion across pages, popups, and lists ([85bb446](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/85bb44645bce98d82581b9a1c4307e3b4340f7d9))
* add skeletons to report and detail surfaces ([084722c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/084722c763d840c4434323359926cb8837d3aaf6))
* add skeletons to reservation, blocking, notification and maintenance lists ([b311a79](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b311a79ec775dff2932a7a816ffff2e985ab635d))
* add theme toggle view transition ([a36d8c6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a36d8c62f07f771d4ae2353ef36f8536596c6073))
* animate reservation and notification feedback ([1334ebb](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1334ebba62ea44e7db416dcd028d78a4c855f6a3))
* band block heatmap by occupancy and dim elapsed hours ([59f8084](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/59f8084f67328fb7e34ec6f1f34b96a7b2cfa1fd))
* **brand:** adopt UFCIM logo teal as the brand color ([2eb08d2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2eb08d267d61141fa1f674ac4cfa1568ffffd474))
* **brand:** adopt UFCIM logo teal as the brand color ([66b8307](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/66b8307bfc777a50ab8a8ef6a60106bd0274a24c))
* **brand:** show UFCIM logo on login page; extract UfcimLogo component ([2553794](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/25537945e69431281d24e131e92fb877de6bc8fb))
* **espacos:** adicionar sheet de filtros ([3ff9b8f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3ff9b8f50f9d14c5c9a5460436fff0d43ba7f309))
* **espacos:** mostrar chips de filtros ativos ([9e5b561](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9e5b561e521dc8e0714da68447a0c1fe597cfcc8))
* **espacos:** paridade do card com o RoomPopup via useRoomDetail (strip, slot, equipamentos + reportar) ([b7bb2bc](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b7bb2bc09757e60d784d4bc8040fb79ef7224b3b))
* **espacos:** reservar pela busca abre o tray contextual (não a página cheia) ([5a157c8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5a157c85ed5aa9669e0ad31f64e16453d951db61))
* **interaction:** adicionar contexto visual ([0728da8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0728da8122f316dc456ee083603b510fab94a2a0))
* lower password minimum to 8 chars to match UFC policy ([324273a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/324273a6583ffaf8fe5ce4b88c6608d1591dad64))
* prompt to reload PWA on new build instead of silent auto-update ([acffe8d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/acffe8d4f4d925cb181b44ec40be8a9ea11a2445))
* prompt to reload PWA on new build instead of silent auto-update ([b12c908](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b12c908ee7b41a7a585f72964e95507aff54db21))
* **reservas:** adicionar estado ao cancelamento ([d5dbe90](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d5dbe90c7edd7f820d0e9f1833ece5c04aead41d))
* **reservas:** contar ocorrências da série pelo backend ([15d2bd4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/15d2bd488147f5ce45f1bc5e777e9b16c4d18e66))
* **reservas:** destacar reserva criada ([9a63bae](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9a63bae4a849d75b390dd288c7c16453fdbfa99f))
* **reservas:** destacar reserva por query ([e3e97e2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e3e97e24ecf2d06d937e566ccb58e76da71b8f49))
* **reservas:** substituir confirm por dialog ([c856a60](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c856a6013532592e951be1d2f68981b60879647f))
* **reservas:** tornar sucesso explícito ([ab1136b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ab1136be048681e45c7633fa9eae625d1d17009b))
* **reservation-tray:** abrir tray contextual pela maquete ([580b804](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/580b804662845ced61fb689ccab35610aed8885d))
* **reservation-tray:** coletar finalidade da reserva ([fc50027](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/fc500276403018cfc3cdf21883ac21f06d70ee3a))
* **reservation-tray:** confirmar reserva no popup ([31bfb0b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/31bfb0b6e15f342481b16d2ac2bca1bf3be4a81b))
* **reservation-tray:** criar fluxo contextual ([1d27eb8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1d27eb86e0ee92e413e58db012d9a08fabd16a03))
* **reservation-tray:** finalizar com sucesso contextual ([22228cc](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/22228cced0e0e64d3651cdf3e436d336c4b84c4e))
* **reservation-tray:** selecionar horário no contexto ([cbdd9eb](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cbdd9eb8500524728b26d399ea126095b1c52f1c))
* **reservations:** type recurring-reservation result to match backend ([b7bf696](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b7bf696da2bced3f5c33daa21de8f51ffa716368))
* sort occupancy report rooms by usage or capacity ([05fe58b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/05fe58be83679dc1a9919a834bc2c45ce4c7c718))
* **viewer:** registrar espaço selecionado ([e24229c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e24229c30a1a82bcc5be11ea4d38c58a069c2620))


### Bug Fixes

* distinguish night turno color from morning in reports ([4f4ce4e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4f4ce4e649c280a0b97409057a3eecb759875d19))
* let mobile RoomPopup scroll when 'Mais detalhes' expands ([95fbf1d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/95fbf1df1644951918b9d82c0c70cf9553541694))
* **MEL-009:** drop backdrop blur behind RoomPopup so focused pin stays visible ([4947b5e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4947b5ef1fe65bbc64ea175abeb362564bd9a7f8))
* **MEL-009:** float the mobile RoomPopup drawer off the screen edges ([45de119](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/45de1198ea47b11c38e5e3b1d27521d838298656))
* **MEL-009:** float the mobile RoomPopup drawer off the screen edges ([9f57e14](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9f57e1443a13b2299456dbfd0370d76e014fbbcf))
* **MEL-009:** keep focused pin visible behind RoomPopup (drop backdrop blur) ([3848f53](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3848f53c141c7c1e168301866ab3915b0295075b))
* **MEL-009:** remove blank scroll space below mobile RoomPopup drawer ([25a15ee](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/25a15eea9472b1556839c029f3190a4964cfe165))
* **MEL-009:** remove blank scroll space below mobile RoomPopup drawer ([5ae4bda](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5ae4bdaab8f2ce089d88b6e2f767beb419abe546))
* **MEL-009:** restore padding on mobile RoomPopup drawer ([5fe625c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5fe625c7ac49c125bf791067047c9904c80012d2))
* **MEL-009:** restore padding on mobile RoomPopup drawer ([e8644f3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e8644f34312175c3268391ba5837295ee512c232))
* **MEL-009:** RoomPopup mobile drawer bleeds off screen (100vw overflow) ([7b74355](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/7b74355bf47b0cdfa24e89ce06bb019906df5dc5))
* **MEL-009:** stop ViewerView 100vw from overflowing the page on mobile ([f750a89](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f750a8995ee66299b698e68287d01e9f9520afab))
* pin notification badge to the bell icon ([2ea5778](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2ea577864b7b4a2fb488762e3570bfa37bc15fcc))
* refine report calendars and heatmap colors ([bc4253d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/bc4253decaaf186bfefcd62d98d1cfe39747dc5c))
* **reservation-tray:** "Voltar para maquete" navega de fato para o pin ([3e8ef2c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3e8ef2cc3d0d0f4bf3d32104a9db5e135a6ade4d))
* **reservation-tray:** ancorar tray como o RoomPopup (base, 420px) para fluxo contínuo ([72cff48](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/72cff48c5c6a01808ce9bd445a195d259ae4f87e))
* **reservation-tray:** manter altura consistente entre etapas (min-height) ([cbb0361](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cbb03618823d0f4c05889c6466ad3db69e55814e))
* **reservation-tray:** manter o estado de sucesso legível antes de avançar (500ms-&gt;1200ms) ([fede1c3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/fede1c399a74f452a766fb353b058b4f1a097653))
* **reservation-tray:** remover UUID do passo de sucesso (fica só no detalhe da reserva) ([13b3e78](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/13b3e78c98c293dbed76e831641529ce84375b5a))
* **router:** redirecionar rotas indefinidas para campus ([2f7ff05](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2f7ff0577b2d11fd944015b985103c99045fce5b))
* **ui:** renderizar popover (calendário) acima de modais via z-popover ([4a64cf2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4a64cf2bc73914e0aaf0cab642193473d06b8b3a))
* **ui:** usar verde sólido vívido no estado de sucesso do StatefulActionButton ([3acc7b4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3acc7b4cb825192542f59eb5d5fc18e69408d7a2))
* **viewer:** abort init when disposed during model load ([c652cab](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c652cab717ac2a00fd4c40b0cf4491ca9a071ade))
* **viewer:** ocultar controles da maquete enquanto o tray de reserva está aberto ([cc7a59d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cc7a59dab36450d024d3aa8854f9a2b5d45db405))
* **viewer:** stop animation loop after dispose ([be7656a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/be7656a0a8e00479a06ceb786810003524f81b09))
* **viewer:** voltar do relatório reabre o popup do espaço, não a visão genérica ([a09e6e8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a09e6e868da155d748b45ba936384f4ae7612e40))

## [3.2.0](https://github.com/abner-augusto/UFCIM-FRONT3D/compare/v3.1.0...v3.2.0) (2026-06-22)


### Features

* **B1-B3:** setup Tailwind v4 + shadcn-vue init + brand OKLCH tokens ([9e9bf8f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9e9bf8fe233dc4eb66fe6619c411463971606919))
* **invite:** collect matrícula on accept and add request-invite CTA on login ([20c303d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/20c303d6e25c061aee13395ba6f21e04261dd58e))
* **maintenance:** desktop nav link, full space location, and 3D deep-link ([e7a4eab](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e7a4eab58498fa730ed35c58b3109e25f56af8af))
* **maintenance:** equipment report triage page for staff/maintenance ([a2d8c01](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a2d8c01c83b0bb0821c81eb8c30cd358907faeb0))
* **MEL-009:** add dark mode toggle and viewer theme sync (Phase 5) ([72a1735](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/72a1735b8cf2138ef27229e5cb3fe4f3099c1338))
* **MEL-009:** migrate forms & list views to shadcn (Tranche 3B) ([4ccdbcf](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4ccdbcf506416a6a4d2e31cf1da4b24fd6234ef7))
* **MEL-009:** migrate overlays to shadcn + viewer groundwork (Tranche 3C) ([0b24565](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0b245651d6ed2949070836084f67caf613ecebb1))
* **MEL-009:** migrate reservation flow, viewer chrome & app shell (Tranche 3D) ([56b7004](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/56b700414220ae54872193f4ab50cd68b50f8c8b))
* **MEL-009:** shadcn setup + leaf components (Tranche 3A) ([5322d8f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5322d8f3b6617b9e2bc120bac3359539b584083e))
* **MEL-009:** shadcn-vue migration + QA fixes (BUG-009/010/011) ([5e79b8c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5e79b8c55150c372bc89569c14f27620b6633d10))
* **MEL-009:** tokenize all colors for dark mode (Phase 7) ([17325eb](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/17325eb34ac42edd21b22aa237c9cfdd94434731))
* **mobile:** horizontally scrollable bottom tab bar with one-time scroll hint ([d8fb640](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d8fb6402134679387137eafb0f7ee51b03d4ed46))
* self-service invite flow, maintenance triage & viewer UI fixes ([253f6a9](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/253f6a90f8edb931f627cac217144b36b762eff3))
* **wp-4:** request invite page with Turnstile, LoginView link, api-errors, route ([c3fe0ac](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c3fe0ac9d39fddfad21157a1be84508f23ae1dd6))


### Bug Fixes

* **e2e:** corrigir binding D1 e claims de department no global-setup ([815c87a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/815c87ac840920de9e2c219ddf891a37279bcc2f))
* **MEL-009:** disable RoomPopup reserve CTA when period fully past (BUG-010) ([1cd3047](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1cd304767a710cd0e82c02e5f82c6c7bdc6c71fa))
* **MEL-009:** gate per-space report route and CTA by role (BUG-009) ([ce521b3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ce521b3d5229cd7520fab9873d9b71d70a60e094))
* **MEL-009:** render RoomPopup as bottom drawer on mobile (BUG-011) ([6619187](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6619187dc0c823d4c79ad2799cc359c98353b597))
* **viewer:** show occupancy heatmap on desktop below the date card ([31314e9](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/31314e935254160e50c8867c57826ebe41286205))

## [3.1.0](https://github.com/abner-augusto/UFCIM-FRONT3D/compare/v3.0.0...v3.1.0) (2026-05-30)


### Features

* **e2e:** add Playwright E2E test suite with real backend integration ([6d3a877](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6d3a8775f69c9641b961b9ced3815a88eca53a20))
* IAUD/Benfica MVP — viewer, reservations, reports & UI pass ([662862a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/662862ab7de0a59cd5633b2104cbabf074e191a0))
* **reports:** add equipment report dialog and space report view ([864aab8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/864aab8c4472491f1cf640f0d5226522e5125334))
* **reports:** surface daily, turno, and per-space occupancy ([aab31c2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/aab31c2e342fb4a0fb9c77ead555fbf407e5dcb6))
* **router:** add type augmentation for route meta ([4e0a948](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4e0a9489076e15be0e25d73c35b15689df78adba))
* **ui:** motion pass — reduced-motion, easing tokens, feedback, transitions ([8f1020d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/8f1020de1cf0727d9d344d7d6fc9874b38e1112f))
* **ui:** page transitions + grid re-animates on date change ([c4a6ebf](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c4a6ebf0b3f77abcf5dfd45724b2a9b6f8d01a80))
* **viewer:** add date filter, pin status labels, schedule grid and block heatmap ([53ff612](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/53ff612f18c55b1d2301cd7db685b53e67fa7498))
* **viewer:** collapse secondary sections behind details toggle in room popup ([db34d57](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/db34d574626f0ce12e981879eba3bf1ff5aeef42))
* **viewer:** interactive hour-range schedule grid in room popup ([e0715f3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e0715f34c60699e5ff7acf79758e6f3a2467e7a7))
* **viewer:** Vue-native search sheet replacing legacy 3D search ([858673d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/858673dbd850b92bccceeca83026870dcafb4df5))


### Bug Fixes

* align getOccupancyReport data mapping with actual backend response shape ([1607175](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1607175b8ff417715dde39602fba9873088c637a))
* **date:** resolve today in local time instead of UTC ([1ddfb09](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1ddfb09ae098f8dd8786607519ef63a73b0748c1))
* **deps:** downgrade vite from 8.x to 7.3.3 due to compatibility issues ([ed0db98](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ed0db98b932064a07d3da566f429bd55293d1028))
* **pin-label:** aplicar cor/linha de status na última linha, não na index 1 ([a394da0](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a394da09bccc6b37acca62a115dec042de347d7e))
* **pin-label:** aumentar gap entre pin e label (0.1 → 0.3) ([d5a7cf7](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d5a7cf7fae713498ae031a6621964067c279fca8))
* **report:** correct 90-day preset off-by-one ([9973003](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9973003afc8fcac464c0846b82f0702a490d3db1))
* **reservation:** add missing useRoute import ([45bde04](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/45bde04cc9931c1a551d106d9bd08a518ca2281c))
* **reservation:** block fully-elapsed hours and follow the grid by default ([f7a28a5](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f7a28a5204a8afde16481134ada02f5c7864eb8e))
* **router:** use slot props pattern for RouterView transition ([c9454d0](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c9454d0bde0b594ec8121792725b936fef88411a))
* **three:** drop redundant initFromManifest call ([da8fbfe](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/da8fbfe908eb8bd516c7b18e60ac083bc877c1dd))
* **ui:** replace side-stripe borders with full borders ([8219eff](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/8219eff71347405d5d382fda43b777d213f30111))
* **ui:** wire reservation description input and clean up dead code ([4feab95](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4feab95f886fde6e6048ed5a9f4e5427aefbc08c))
* **viewer:** advance default reservation start to current hour when date is today ([b00589a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b00589ae799a8033aa9b2bec477d6a5b730802f1))
* **viewer:** block heatmap never matched spaces ([9c7d845](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9c7d845a3817e4dd54fc784bc25ceaa6fbe0538d))
* **viewer:** correct campus filter, spaces limit, and viewer-ready timing ([8a8fb83](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/8a8fb83a29a79dce3dbc5c15f0f42dba98a519bc))
* **viewer:** grid-wrapper removed, transition wraps only hour-grid ([c11facc](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c11facc48f7dc9877af4dfdf6f82e6c31cdcb58f))
* **viewer:** rail alignment, floor stack offset, and date picker ([74b6dbc](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/74b6dbcfaa9b7a5d624d4674a6c15a015ccd6772))
* **viewer:** replace bounce easing with expo ease-out in room popup ([594bab7](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/594bab7645f2d637d3b7cec8a7db318694d70ea9))
* **viewer:** restore hour-grid flex layout + staggered slide-fade animation ([ecade10](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ecade10a302bcc3f9d92a0ac951409ffe43d6971))
* **viewer:** search bar limitada e andares acima dos blocos ([66d3495](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/66d349558671bfce724696fb10c449f914226677))
* **viewer:** wire fullscreen toggle and clean up on unmount ([d31bb27](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d31bb27b5577b6a095fcca047ba15e4b0dd85f22))

## [3.0.0](https://github.com/abner-augusto/UFCIM-FRONT3D/compare/v2.0.0...v3.0.0) (2026-05-12)


### ⚠ BREAKING CHANGES

* **config:** VITE_API_BASE_URL environment variable has been removed. API requests now route through configured proxy endpoints instead of direct environment-based URLs.

### Features

* add foundational mobile primitives (tokens, resets, PWA meta, and icons) ([68501a5](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/68501a5c7c8d6823927a1f99d6561e2a4752b0f6))
* implement notifications panel and enhance notification handling in UI ([2327660](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2327660715dad0b44bdec2c0e3321b4e4ac19291))
* implement responsive shell with top bar, bottom tab bar, and nav drawer ([4a01d71](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4a01d719bfb38234af4e7cc1a15d801b60b53704))
* improve 3D viewer overlay UX on mobile ([733308a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/733308aeb6d5c55f9a063bfc9576ad62bd4eb9e6))
* **notifications:** add preview limit and view all navigation to notification panel ([3bae7aa](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3bae7aaa5c41df49c20ae243039843a1361bd0ba))
* polish auth and profile views for mobile with dvh and tap targets ([a6de0e5](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a6de0e58eb90d457016c0418f920c8fca60a06ea))
* polish booking forms for mobile with sticky CTAs and responsive grids ([1d282e2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1d282e27fa596a6e3a8ed1874ad4877f37934315))
* polish list views and selection screens for mobile responsiveness ([cb0851d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cb0851df5775f0a318ab6f3bd00f5c7d0835323c))
* polish RoomPopup for mobile with fixed positioning and responsive layout ([8169795](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/8169795fe39730918d5520edfba463a0ad6daed3))
* **reports:** add occupancy report dashboard with charts and filters ([af42c36](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/af42c36995665c65f7f0f86473749e499884c79c))
* **reports:** update occupancy report structure and remove unused summary fields ([506767b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/506767b395eb4c7e49fd5dd33d1053871f172869))
* **security:** add admin role and portal access with notification indicator ([89f0bea](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/89f0bea10334a7dcce039c3a3115864ed7c7b3a0))
* **three:** enhance camera behavior with height constraint and config updates ([d2af90e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d2af90eabbe3d5b3ca54ef45ab78fa5f0a8e0444))
* **ui:** replace bottom floor panel with fixed controls rail for mobile viewer ([00dec7a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/00dec7ab0226c2ec4e2784dec58360883c2b9180))


### Bug Fixes

* **3d:** remove duplicate 'Bloco' prefix in room popup ([42ef75b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/42ef75b169e8bba8be71b7dd4e55cf95027e8df6))
* **three:** correct touch gesture mappings for intuitive camera controls ([6b02bf8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6b02bf8fd710179650542d65797e9f08f6d6d36f))
* **ui:** add periodic unread badge poll for notification bell ([c2bc27d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c2bc27d4880fcdf3898f593c4161ed5ec5532535))
* **ui:** add spacing between room name and block in search results ([2493555](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/24935556b16c904e92d2231da1ffadc47435985e))
* **ui:** close search sheet and open popup when selecting search result ([5a80cc5](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5a80cc55aff6acedc60c0681a01336093cb48d8b))
* **ui:** refresh unread count on route change ([8e2d7aa](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/8e2d7aa96ec42ae94f6284c0dce4ea44193301d0))


### Performance Improvements

* **three:** apply low-risk 3D performance fixes ([952fae4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/952fae4ebe223f9fed35c2018012c5b8518d0544))
* **three:** lazy-load initial 3D floors ([1f42a52](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1f42a524a2f61bc450ccb3704c1c01211f6feae4))
* **three:** optimize 3D rendering performance with adaptive configuration and prioritized loading ([c58acc3](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c58acc3fc6678f18723be640d364a151d4b53db5))


### Build System

* **config:** replace environment-based API configuration with proxy-based routing ([1d034ec](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1d034ecdaec753e91c2cfc639bc2233c0eb1c50a))

## [2.0.0](https://github.com/abner-augusto/UFCIM-FRONT3D/compare/v1.0.0...v2.0.0) (2026-04-28)


### ⚠ BREAKING CHANGES

* **ui:** Reservation status type now includes 'overridden' state; Space interface now includes optional equipment array; Blocking interface now includes optional space object with full details.

### Features

* Add dynamic camera zoom for block focus ([9b42f90](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9b42f90bf0dbbc06194726b047ff95ae5c1f9fa9))
* **auth:** add role permission constants and hasRole helper ([10b5944](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/10b59444ade76bb3fa9970252924d97a2f6c0a55))
* **auth:** implement token refresh, invitation system, and master admin support ([f36bce2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f36bce28ba1f705d07105686047e4cbac1737e53))
* **blocking:** add blocking creation view and my-blockings placeholder ([dd3822e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/dd3822eef7256dba85572d1e9d3a7b4e65235315))
* **campus:** add department selection step for Benfica campus ([07251e4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/07251e476e09a93597dd9647d0345346f91151b5))
* **infra:** use _worker.js for API proxying and remove non-functional _redirects ([2726c9c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2726c9c549f1dca17967977cd615a9a365f6f003))
* **my-reservations:** add cancellation reason display for canceled reservations ([a0a1347](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a0a134766c979ddcb06e7d7de210d6461f3d6633))
* **nav:** register blocking and profile routes; update AppHeader links ([fac51da](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/fac51da9f2bfe420965b3bd54a5af1a7c80b9d02))
* Phase 0 and 1 for app refactor ([f7c046a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f7c046ae673e7a522e4e6744c6210ebe7df02de5))
* Phase 3 — Vue app shell with routing, stores, and API layer ([8666306](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/86663068a073a49e1b9f1dec8126f70b4506de13))
* Phase 4 — campus selection screen + fix dev auth flow ([f2b0cfb](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f2b0cfb88dbc5b5acd309f9b9c1eb72220bb8738))
* Phase 5 — Three.js viewer integration + space-driven pin system ([ff8a1a7](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/ff8a1a7b905af26cd070651b3526ad1e98d5e8da))
* Phase 6 — reservation flow, my reservations, and notifications ([060a711](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/060a711ff70a61e422f1462394411200d5d1a8b8))
* **pin-status:** update pin status logic to include 'closed' state and adjust reservation conditions ([4790293](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4790293c5dae80ee27c06d12ed7737b3dd359766))
* **profile:** add user profile view with role display and logout ([b47fd45](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b47fd45328b7f5cd5924d3424a9fc33f9107e20d))
* Rename resetCamera to resetView ([50fcba5](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/50fcba5c907fa7670109ae50054b22488cff58f9))
* **reservation:** add recurring flow, role guard, and fix availability check ([3de36bc](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3de36bc33d1d8097ec023802b19f529d40541c5a))
* **reservation:** enhance reservation functionality with custom scheduling and availability checks ([10028a2](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/10028a2d1e09b3ebab1670e6c04b87b9754a6475))
* **reservations:** implement series cancellation and group reservations by recurrence ([9b49952](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9b4995244c47fe79a46a9a1ac4889e1df5b97420))
* **space-browser:** implement space browsing functionality with filters and search ([74fe486](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/74fe48694eafa8822e8805bc581e49ca3dbbdc2d))
* **space:** add Equipment type, equipment list in popup, and role-gated actions ([0c9d44d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0c9d44db01f45e389f634013268398c50f7bb5b2))
* **space:** enhance Space interface with additional properties and update RoomPopup and ReservationView components for improved space information display ([3b2e646](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3b2e646da451e61b8a1fb74a7f7173c8e6d09d89))
* **ui:** add date picker for space availability filtering ([54e997e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/54e997e48a77996ae5f2b09a1d487eaf6a5da7c8))
* **ui:** add notification badge, equipment display, blocking management, and reservation enhancements ([15d0fc4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/15d0fc421eff92ba60482675b7b41da4b0d793cd))
* **ui:** add viewer route to AppHeader and update campus store for session management ([0a46008](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0a460080592ea859bf5a03cbf64a2c235cac9f64))
* **ui:** display completed status for past confirmed reservations ([5bba6c8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5bba6c8ca4d5658fc5e4366802cbb510e00ab100))
* **ui:** enhance MyReservationsView with expandable reservation details and improved styling ([0d72aed](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0d72aed48726273f7849f95779e592e8947467bf))
* **ui:** enhance RoomPopup and ThreeViewer components with equipment grouping and floor UI visibility toggle ([6bdcf9d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6bdcf9db3db0580b4bb1c36466bafbbb59069049))
* **ui:** update reservation logic to use 'reservable' property and handle non-reservable spaces ([6e9860a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6e9860aeab8244019bace4e303b9e2c87cdab29b))
* **viewer:** add pin availability and reservation status feedback ([d03369c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d03369c3d1636fe557b14487b03c50736c588849))
* **viewer:** update pin opacity for blocked and non-reservable rooms ([3877aea](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3877aeabb4c28b1bdd75309a8bf58245b5428026))


### Bug Fixes

* **api:** align frontend client with documented contracts ([63affcc](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/63affcce80049064a865819998751428a7089708))
* **api:** bypass CORS using relative paths and Cloudflare Pages proxying ([634c852](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/634c85205c8c83600ce10d5cd11e2e4390427b35))
* **auth:** restore user from token on page refresh ([610141c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/610141c0f9eec2a70bc39391f2cccd6c3797f5c5))
* backend-driven pin visibility, dedup pin events, and UI cleanup ([63658d6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/63658d6c10640fa9c9d25cab9122a2ec0eceb01c))
* **blocking:** ensure reason is always trimmed before submission ([70c29ed](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/70c29edd19254ee593259f8b4004ff4aaae3249e))
* **blocking:** update full day blocking end time from 23:00 to 24:00 ([877a396](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/877a396492111fb0cf28cc180e6300e568fe5a79))
* **build:** correct build:manifest script to use supported CLI options ([bcdd9a6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/bcdd9a6abbe55342587a58b107040689acc67138))
* handle potential null data in reservations and notifications loading ([2c15022](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2c15022332856b5e910845948143982ef47ed96b))
* **reservation:** replace timeSlot with startTime/endTime to match backend schema ([50632e0](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/50632e099cc2af79262cb114974791673dff1c99))
* **ui:** display space number instead of name in room popup and card ([b9b3e28](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b9b3e283a7970f4f5825f9b4986d71b8efabcb93))
* **ui:** show exact times on reservations and fix invalid date on notifications ([b9cdea4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b9cdea4a17171e80fa727b4ce16a210a79ec549c))
* **ui:** update blocked pin color to grey for better visibility ([d531a2a](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d531a2a32977fb8cbf1eb333e964bbcdc28d37a2))


### Performance Improvements

* Increase camera near clipping plane to 1 ([4e4a43b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4e4a43b93bc9e24f69b3c9a57871c2bdf219343c))

## 1.0.0 (2025-11-28)


### Features

* Add favicon to site ([b69cb3c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b69cb3c96b1adf266faf43d333191cd7735a5da6))
* add loading screen to app initialization ([3b7070b](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/3b7070b501f4da1e0a0979be60d7a7c2d8aaad26))
* Add manifest.json generation script and update package dependencies ([9bd5e45](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9bd5e45581e2ed8d7f28d9b62c8fdf9567e67dc9))
* Add new GLB model files for IAUD project across multiple blocks and floors ([b4ff5c1](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b4ff5c154a5eeebae07f0837f0b8e423a5f801ae))
* Add pins for various rooms in IAUD manifest ([2d6ddf1](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2d6ddf1a3cb3f3cabf6160352dae987ea07ea7ad))
* Add project README ([e9870e6](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e9870e61ad4e20ac8369563cf077d8f64eafe053))
* Add repomix-output.txt to .gitignore ([74067b7](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/74067b79bab060024cd74b1d521b7909e7d2c83e))
* Add Roboto font and unify font usage across UI ([b92cf75](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b92cf7579b44e7257864d25ea0455a4fd949474e))
* Add search bar functionality ([1cb3193](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1cb319336366c22fd46dddf5544b1d74e51cab3e))
* Add stats.js for performance monitoring and enhance rendering options in App component ([bcee4b1](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/bcee4b1ee65c1db8deb95a9e31862fa3d75b20f0))
* Add support for silent pins ([9c11aff](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9c11aff44baf1f0384f707096f2d9573eeb00a7f))
* Add table of pins by block and floor to README ([604a2cb](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/604a2cbe2f96a659f4b54a8284f6d9518b1f6c77))
* Add XLSX to JSON pipeline for popup data ([cca0ca1](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cca0ca1d42d4b648956ccf892ab8022b33b27a69))
* Adjust pin sprite positioning and scaling for improved visibility ([a5cc1c0](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/a5cc1c05b6c47691c4e7f3f4b1072538cd08b958))
* API for focusing on pins and buildings ([71ef734](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/71ef734a1d40c674bbc72f58838b47299613e3d5))
* Disable interactions when showing popup ([1195f19](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1195f1990aa7e1e5d7d2c3c75f81aa697260a4b2))
* Document public viewer API in README ([2627e7e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2627e7e321e46e4d99463563f08825b910be31dd))
* Enhance camera debug UI and improve camera positioning logic ([6e93689](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6e93689e508afb4ef2fcebbaa3ba88aca1a7f4a2))
* Enhance camera focus behavior and pin management in UI ([84fa953](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/84fa9537ece5e414542272ebcdaebfb13fe9c108))
* Enhance interaction management with blocking meshes and debug menu ([9b5d9e8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9b5d9e843dba6add33d73dcb687989121266fe6e))
* Enhance pin management and visibility handling in interaction and model managers ([e6743d4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e6743d4d1b38f52f0a1e876bbd053477870e1da0))
* Enhance popup functionality and interaction management with floor level filtering ([cb977ba](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/cb977ba30ce66289ca68ea5e1987a5745f2f4c17))
* Enhance PopupManager to manage selected pin to show on top of the model ([738a71e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/738a71e59290adf990e1c6b1e7415899ea2af1f3))
* Implement CameraManager and PopupManager enhancements for improved UI interactions and camera controls ([019c4b1](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/019c4b1c51edaca695573828a0f226e72b1fe228))
* Implement core application structure with Three.js ([1bfafa7](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/1bfafa7c865076b2225c893a88a226815bda4e93))
* Implement custom outline pass and surface ID generation for enhanced visual effects ([f4a1c99](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/f4a1c996e4abc132dafdbec85dabe22bf9fa712d))
* Implement PinFactory for managing pin creation and labeling, enhance interaction with blocking meshes ([9679d9e](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/9679d9ec05f460106e11472da1f041c44cc9622c))
* Improve pin label rendering ([6f8b000](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/6f8b0003e86dab3bb0db07ec2416a9ab48528535))
* Integrate CameraManager into App for enhanced camera controls and update model loading process ([db1848d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/db1848d5a5c0c684fde21ea47030653d19ff72c5))
* pin now respect openspopup flag ([0e254a9](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/0e254a979dae5b8c34f1d8ee8a5f6114ebedb9d1))
* Refactor API logic into UFCIMAPI class ([b24f84d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b24f84ddc2855ab3bf27324747668a7f90082fb9))
* Refactor App initialization into helper methods ([5e67f07](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5e67f076ffe069f89469b1b601e8243b758912c6))
* Refactor App.js method order and grouping ([b2ae994](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b2ae99419213d58aea2b2c2e137a4bf6cc983c7f))
* Refactor application structure and introduce PopupManager ([c74a96d](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c74a96dd41da8929c56059b3e8ac12ee8f7d31b1))
* Refactor debug menu to use lil-gui ([b2495d4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b2495d4dafd0767252ddf39e4a0e46d7819872e3))
* Refactor ModelManager for DRACO support and cleanup ([be1b885](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/be1b885cd98afed84607b7696c7c256f8cf78998))
* Refactor ModelManager to enhance manifest handling and floor management ([da66f68](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/da66f68ecdee0bdaf34a3f3dff85d09e85c13c53))
* Remove FindSurfaces and inline getSurfaceIdMaterial ([2b27aba](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/2b27aba49c3b08f4a4ac6070c6f555432e07f40f))
* removed old debug UI code ([b1a9ff8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/b1a9ff8923702b45ef06068567d73494926b7a84))
* Standardize room IDs and update manifest generation ([e243515](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/e243515096b74f0f6b6cff383beee91e5f272098))
* support hidden models ([af7e18f](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/af7e18fd03a150528345933a3505e237c2ce2172))
* UI controls and stats management in App ([c106104](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/c1061047127af31a0c7d6fa3ba6e951993c4478e))
* Update build script to include manifest generation before building ([5bfd1d8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/5bfd1d8554b0fda10a844935c2042e45224a8119))
* update IAUD 3D models and manifest pins ([44e72d8](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/44e72d880844cf34ac49156c785912e3900ed054))
* update IAUD models to use draco compression ([636bf55](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/636bf55eb684ce4a86a625e8451fddac57314a00))
* update model loading logic ([69e6eaa](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/69e6eaa119541c2bde926ebb89d1b04584c21db3))
* Update pins table section in README ([574d994](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/574d99409f411873c04bd9f64308a4a84e8bfd41))


### Bug Fixes

* Filter invisible objects from raycast targets ([d8e8438](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/d8e843822f0bad0f5de188935f7fcc201939b676))
* pretty-print json by default on pins db ([667b43c](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/667b43c5082294c0c7784d9ca46ed2d2327f6bd6))
* Temporarily disable outline shader in CustomOutlinePass ([4b290c4](https://github.com/abner-augusto/UFCIM-FRONT3D/commit/4b290c4e212a940a9789b640529e445c9d295b22))
