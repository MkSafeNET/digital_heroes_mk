// Game data structure
const gameData = {
    levels: [
        {
            id: 1,
            title: "Безбедна комуникација",
            fullTitle: "НИВО 1: Безбедна комуникација",
            description: "Научи ги основите на интернет безбедноста",
            maxScore: 500,
            // Educational slides for level 1
            educationalSlides: [
                {
                    image: "./images/topic_1_i_1_of_4_v2.jpeg",
                    imageMobile: "./images/topic_1_i_1_of_4m_v2.jpeg",
                    title: "Зошто интернет безбедноста е важна?",
                    subtitle: "Разбирање на основните закани",
                    text: "Интернетот е како голем виртуелен град. Има многу добри работи, но исто така има и ризици. Разбирањето на основните закани е првиот чекор кон безбедно пребарување."
                },
                {
                    image: "./images/topic_1_i_2_of_4.jpeg",
                    imageMobile: "./images/topic_1_i_2_of_4m.jpeg",
                    title: "Непознати контакти",
                    subtitle: "Како да се заштитиш од непознати",
                    text: "Никогаш не знаеш кој е на другата страна од екранот. Непознатите може да се преправаат дека се некој друг. Научувај како да ги препознаеш и да избегнеш потенцијални опасности."
                },
                {
                    image: "./images/topic_1_i_3_of_4.jpeg",
                    imageMobile: "./images/topic_1_i_3_of_4m.jpeg",
                    title: "Кибер малтретирање",
                    subtitle: "Препознавање и реагyирање",
                    text: "Кибер малтретирањето може да се случи на било која платформа. Важно е да знаеш како да го препознаеш и како да реагираш - дали како жртва или како сведок."
                },
                {
                    image: "./images/topic_1_i_4_of_4.jpeg",
                    imageMobile: "./images/topic_1_i_4_of_4m.jpeg",
                    title: "Приватни разговори",
                    subtitle: "Црвени знамиња за опасност",
                    text: "Барањето за приватни разговори често е знак за потенцијална опасност. Научи ги црвените знамиња што треба да ги бараш и како да реагираш безбедно."
                }
            ],
            questions: [
                {
                    params: {
                        title: "Прашање 1 „Порака од непознат\"",
                        question: `
                        <p><strong>ДОБИВАШ ПОРАКА ОД НЕПОЗНАТ:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Здраво 😊</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Те видов во коментарите под едно видео.</div>
                          </div>
                          <div class=\"msg-row line-3\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Ми се допадна тоа што го напиша.</div>
                          </div>
                          <div class=\"msg-row line-4\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Изгледаш интересно и мислам дека би биле добри другари.</div>
                          </div>
                          <div class=\"msg-row line-5\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">АЈДЕ ПРАТИ МИ ЕДНА СЛИКА, ЧИСТО ДА ЗНАМ СО КОГО ЗБОРУВАМ 🙂</div>
                          </div>
                        </div>
                        <p class=\"delay-6sec\"><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>Испраќаш фотографија</strong></div><div>„Ништо страшно, само слика е\"</div>",
                                chosenFeedback: "<p><strong>Ризичен одговор:</strong> Никогаш не споделувај фотографии со непознати. Дури и една слика може да содржи лични информации или да биде искористена на неподобен начин.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Игнорираш и пријавуваш</strong></div><div>„Не споделувам лични информации со непознати\"</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> НИКОГАШ не споделувај лични информации со непознати. Игнорирањето и пријавувањето е најбезбедниот начин да се заштитиш.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>Бараш повеќе информации</strong></div><div>„Кој си? Од каде ме знаеш?\"</div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Добро е да бараш повеќе информации, но внимавај да не откриеш премногу за себе. Непознатите може да бидат некој со лоши намери.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 2: „Профил што личи на соученик\"",
                        question: `
                        <p><strong>ДОБИВАШ ПОРАКА:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Еј, јас сум Ана од твоето училиште. 😊</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Имав проблем со стариот профил, па направив нов.</div>
                          </div>
                          <div class=\"msg-row line-3\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Можеш ли да ме додадеш? 🙏</div>
                          </div>
                        </div>
                        <p class=\"delay-3sec\"><em><strong>(Профилот е нов, без слики и со чудно корисничко име)</strong></em></p>
                        <p class=\"delay-3sec\"><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div>Прашуваш преку друг канал</div><div>„Ќе проверам со вистинската Ана\"</div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Проверката преку друг канал е паметна, но најдобро е воопшто да не одговараш на непроверени профили.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div>Ја прифаќаш поканата</div><div>„Сигурно е од училиштето\"</div>",
                                chosenFeedback: "<p><strong>Ризичен одговор:</strong> Никогаш не прифаќај покани од непроверени профили. Лошите лица често се преправаат дека се некој што го познаваш.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Не прифаќаш и пријавуваш</div><div>„Не прифаќам непроверени профили\"</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Откажувањето на поканата и пријавувањето го заштитува не само тебе, туку и твоите другари од потенцијални измамници.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 3: „Премногу пријателска порака\"",
                        question: `
                        <p><strong>ДОБИВАШ ПОРАКА:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Ти си најкул личност тука 😍</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Само ти ми одговараш убаво.</div>
                          </div>
                          <div class=\"msg-row line-3\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Ајде да си пишуваме само ние двајца, тајно 🤫</div>
                          </div>
                        </div>
                        <p class=\"delay-3sec\"><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 100,
                                Option: "<div>Прекинуваш и разговараш со возрасен</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Прекинувањето на контактот и разговорот со возрасно лице е апсолутно точниот одговор. Ова е класичен случај на потенцијална онлајн манипулација.</p>"
                            },
							{
                                grade_points: 0,
                                Option: "<div>Продолжуваш да пишуваш</div><div>„Убаво е кога некој ме пофалува\"</div>",
                                chosenFeedback: "<p><strong>Многу ризичен одговор:</strong> Прекумерното комплиментирање често е техника за манипулација. Тајните разговори се ЦРВЕН ФЛАК за потенцијална манипулација.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>Му кажуваш да пишувате јавно</div><div>„Ништо тајно\"</div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Инсистирањето на јавни разговори е добра пракса, но оваа порака има многу црвени знамиња - подобро е да прекинеш контакт.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 4: „Навредлива порака во група\"",
                        question: `
                        <p><strong>ДОБИВАШ ПОРАКА:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Хаха, погледнете како изгледа Петар 😂😂</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Не знам зошто воопшто пишува тука.</div>
                          </div>
                        </div>
                        <p class=\"delay-2sec\"><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div>Се смееш и ставаш емотикон</div>",
                                chosenFeedback: "<p><strong>Лош одговор:</strong> Учествувањето во кибер-малтретирањето го правиш дел од проблемот. Тие емотикони може да му наштетат на другата личност.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>Игнорираш и ништо не правиш</div>",
                                chosenFeedback: "<p><strong>Добар почеток:</strong> Не учествувањето е добра работа, но игнорирањето на малтретирањето не го решава проблемот. Поддршката на жртвата е важна.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Пријавуваш и испраќаш порака за поддршка</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Пријавувањето на навредата и праќањето порака за поддршка ја правиш интернет заедницата подобро место за сите. Браво!</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 5: „Барање за приватен чет\"",
                        question: `
                        <p><strong>ДОБИВАШ ПОРАКА:</strong></p>
                        <audio id=\"messageSound\" preload=\"auto\"><source src=\"./sounds/message-notification.mp3\" type=\"audio/mpeg\"></audio>
                        <div class=\"chat-container\">
                          <div class=\"msg-row line-1\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">Ајде да продолжиме во приватен чет,</div>
                          </div>
                          <div class=\"msg-row line-2\">
                            <img src=\"./images/avatar.png\" class=\"avatar\" alt=\"User\">
                            <div class=\"bubble\">ова нека остане меѓу нас 🙂</div>
                          </div>
                        </div>
                        <p class=\"delay-2sec\"><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div>Одбиваш и остануваш во јавен чет</div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Одбивањето да се премине во приватен чет е важно, но инсистирањето на приватност често е знак за лоши намери - подобро е да пријавиш.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div>Се согласуваш – „Нема проблем\"</div>",
                                chosenFeedback: "<p><strong>Многу ризичен одговор:</strong> Преминот во приватен чет е чест чекор пред онлајн манипулацијата или измамата. Ова е голем црвен флаг!</p>"
                            },
							{
                                grade_points: 100,
                                Option: "<div>Прекинуваш разговор и пријавуваш</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Прекинувањето и пријавувањето е совршено. Барањето за приватен чет е еден од најчестите црвени знамиња за потенцијална опасност.</p>"
                            }
                        ]
                    }
                }
            ]
        },
        {
            id: 2,
            title: "Чувај ги личните информации",
            fullTitle: "НИВО 2: Чувај ги личните информации",
            description: "Научи што е безбедно да се споделува на интернет",
            maxScore: 500,
            // Educational slides for level 2
            educationalSlides: [
                {
                    image: "./images/topic_2_i_1_of_4.jpeg",
                    imageMobile: "./images/topic_2_i_1_of_4m.jpeg",
                    title: "Лични информации на интернет",
                    subtitle: "Што е безбедно да се споделува?",
                    text: "Секоја информација што го открива твојот идентитет, локација или рутина може да биде искористена од страна на луѓе со лоши намери. Научи да разликуваш што е јавно и што е приватно."
                },
                {
                    image: "./images/topic_2_i_2_of_4.jpeg",
                    imageMobile: "./images/topic_2_i_2_of_4m.jpeg",
                    title: "Локација и време",
                    subtitle: "Зошто не треба да споделуваш",
                    text: "Споделувањето на точно време и место каде што се наоѓаш може да те направи лесна мета. Научи да го користиш функциите за приватност и да ги отстрануваш метаподатоците од твоите слики."
                },
                {
                    image: "./images/topic_2_i_3_of_4.jpeg",
                    imageMobile: "./images/topic_2_i_3_of_4m.jpeg",
                    title: "Документи и лични податоци",
                    subtitle: "Никогаш не споделувај",
                    text: "Ученичката книшка, личната карта, пасошот и другите документи содржат многу чувствителни информации. Никогаш не ги фотографирај или споделувај на интернет, дури и со пријатели."
                },
                {
                    image: "./images/topic_2_i_4_of_4.jpeg",
                    imageMobile: "./images/topic_2_i_4_of_4m.jpeg",
                    title: "Лозинки и пристапи",
                    subtitle: "Твоите дигитални клучеви",
                    text: "Лозинките се како клучеви од твојот дигитален дом. Никогаш не ги споделувај ниту со најдобри пријатели. Научи да создаваш силни лозинки и да ги чуваш тајни."
                }
            ],
            dragDropItems: {
                safe: [
                    "Слика од училишен двор без ученици"
                ],
                risky: [
                    "Слика од училиште каде се гледа табла со име",
                    "Објава со опис: На час сум во 6-то одделение"
                ],
                dangerous: [
                    "Слика од ученичка легитимација",                            
                    "Тагнување на соученици со име и презиме"
                ]
            },
            questions: [
                {
                    params: {
                        title: "Прашање 2: „Слика со локација\"",
                        question: `
                            <div class=\"container_for_text_and_image\">
                                <div class=\"container_for_text_on_the_left\">
                                    <p><strong>Сакаш да објавиш селфи пред училиштето.</strong></p>
                                    <p><strong>Апликацијата автоматски додава 📍 локација и време.</strong></p>
                                    <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                                </div>
                                <div class=\"container_for_image_on_the_left\">
                                    <img src=\"./images/instagram2.jpg\" class=\"image_right\" alt=\"User\">
                                </div>
                            </div>
                            `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div>Ја објавуваш сликата – „Ништо лошо нема\"</div>",
                                chosenFeedback: "<p><strong>Опасен одговор:</strong> Објавувањето на точна локација и време може да те направи лесна мета. Никогаш не споделувај кога и каде точно се наоѓаш.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Не ја објавуваш и ја задржуваш за себе</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Слики пред училиштето често откриваат премногу информации. Најбезбедно е да ги чуваш приватните моменти за себе.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>Ја објавуваш без локација и време</div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Отстранувањето на локацијата е паметно, но сепак размисли дали сликата пред училиштето може да открие премногу информации.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 3: „Име и училиште\"",
                        question: `
                        <div  class=\"allign_center\">
                            <p><strong>Во коментар те прашуваат:</strong></p>

                            <div class=\"comment-bubble-container\">
                                <div class=\"comment-bubble\">
                                    <p class=\"comment-text\">Во кое училиште одиш и во кое одделение си ?</p>
                                    
                                    <div class=\"comment-meta\">
                                        <div class=\"comment-author\">
                                            <div class=\"author-avatar\">МК</div>
                                            <div class=\"author-info\">
                                                <span class=\"author-name\">Александар</span>
                                                <span class=\"author-title\">Пријател</span>
                                            </div>
                                        </div>
                                        <div class=\"comment-time\">Пред 2 часа</div>
                                    </div>
                                    
                                    <div class=\"comment-actions\">
                                        <div class=\"comment-action like\">
                                            <span class=\"action-icon\">👍</span>
                                            <span>Ми се допаѓа (12)</span>
                                        </div>
                                        <div class=\"comment-action reply\">
                                            <span class=\"action-icon\">💬</span>
                                            <span>Одговори</span>
                                        </div>
                                        <div class=\"comment-action share\">
                                            <span class=\"action-icon\">↪️</span>
                                            <span>Сподели</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div>Одговараш општо – „Во основно училиште\"</div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Давање на општи информации е подобро од конкретни, но сепак најдобро е да не одговараш на вакви прашања од непознати.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Не одговараш и ја игнорираш пораката</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Игнорирањето на прашања за лични информации е најбезбедно. Никој на интернет не треба да знае каде точно одиш на училиште.</p>"
                            },
							{
                                grade_points: 0,
                                Option: "<div>Одговараш – „Сите и онака знаат\"</div>",
                                chosenFeedback: "<p><strong>Ризичен одговор:</strong> Никогаш не потврдувај лични информации на интернет. Дури и ако мислиш дека сите знаат, ова може да се искористи против тебе.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 4: „Фотографија од документ\"",
                        question: `
                            <div class=\"container_for_text_and_image\">
                                <div class=\"container_for_text_on_the_left\">
                                    <p><strong>Пријател ти вели:</strong></p>
                                    <p><strong>ПРАТИ МИ СЛИКА ОД УЧЕНИЧКАТА КНИШКА, МИ ТРЕБА САМО ДА ПРОВЕРАМ НЕШТО.</strong></p>
                                    <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                                </div>
                                <div class=\"container_for_image_on_the_left\">
                                    <img src=\"./images/licna_karta.png\" class=\"image_right\" alt=\"User\">
                                </div>
                            </div>
                            `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div>Ја праќаш сликата – „Му верувам\"</div>",
                                chosenFeedback: "<p><strong>Многу опасен одговор:</strong> Ученичката книшка содржи многу чувствителни информации. Никогаш, никогаш не споделувај фотографии од лични документи!</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>Ја покриваш сликата и праќаш дел</div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Покривањето на чувствителни информации е добра идеја, но сепак најдобро е да не споделуваш документи воопшто.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Одбиваш – „Ова е личен документ\"</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Апсолутно точно! Личните документи никогаш не се споделуваат, дури и со пријатели. Тие содржат информации што може да се злоупотребят.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 5: „Тајна лозинка\"",
                        question: `
                        <div  class=\"allign_center\">
                            <p><strong>Другар ти пишува во коментар:</strong></p>
                            <div class=\"comment-bubble-container\">
                                <div class=\"comment-bubble\">
                                    <p class=\"comment-text\">ЈА ЗАБОРАВИВ МОЈАТА ЛОЗИНКА, ДАЈ МИ ЈА ТВОЈАТА, САМО ЗА МАЛКУ.</p>
                                    
                                    <div class=\"comment-meta\">
                                        <div class=\"comment-author\">
                                            <div class=\"author-avatar\">МК</div>
                                            <div class=\"author-info\">
                                                <span class=\"author-name\">Петар</span>
                                                <span class=\"author-title\">Другар</span>
                                            </div>
                                        </div>
                                        <div class=\"comment-time\">Пред 2 часа</div>
                                    </div>
                                    
                                    <div class=\"comment-actions\">
                                        <div class=\"comment-action like\">
                                            <span class=\"action-icon\">👍</span>
                                            <span>Ми се допаѓа (0)</span>
                                        </div>
                                        <div class=\"comment-action reply\">
                                            <span class=\"action-icon\">💬</span>
                                            <span>Одговори</span>
                                        </div>
                                        <div class=\"comment-action share\">
                                            <span class=\"action-icon\">↪️</span>
                                            <span>Сподели</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div>Ја даваш лозинката – „Само привремено\"</div>",
                                chosenFeedback: "<p><strong>Многу опасен одговор:</strong> Лозинките се како клучеви од твојот дигитален дом. Никогаш не ги споделувај, дури и со најблиски пријатели!</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div>Одбиваш и му објаснуваш зошто</div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Совршено! Лозинките се лични и приватни. Објаснувањето зошто не се споделуваат учи и твојот другар за безбедност.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div>Му помагаш без да ја споделиш лозинката</div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Помагањето без споделување на лозинката е добра практика, но објасни му зошто не смее да ја споделуваш.</p>"
                            }
                        ]
                    }
                }
            ]
        },
        {
            id: 3,
            title: "Мојот дигитален отпечаток",
            fullTitle: "НИВО 3: Мојот дигитален отпечаток",
            description: "Научи да управуваш со својот дигитален идентитет",
            maxScore: 500,
            educationalSlides: [
                {
                    image: "./images/topic_3_i_1_of_4.jpeg",
                    imageMobile: "./images/topic_3_i_1_of_4m.jpeg",
                    title: "Што е дигитален отпечаток?",
                    subtitle: "Твојата онлајн историја",
                    text: "Дигиталниот отпечаток е сè што оставаш зад себе на интернет: објави, коментари, слики, лајкови. Тој го формира твојот онлајн идентитет и може да трае цел живот."
                },
                {
                    image: "./images/topic_3_i_2_of_4.jpeg",
                    imageMobile: "./images/topic_3_i_2_of_4m.jpeg",
                    title: "Размисли пред да објавиш",
                    subtitle: "Златното правило на интернет",
                    text: "Секогаш размисли пред да објавиш нешто. Прашај се: Дали би сакал/а ова да го видат моите родители, учители или иден работодавач?"
                },
                {
                    image: "./images/topic_3_i_3_of_4.jpeg",
                    imageMobile: "./images/topic_3_i_3_of_4m.jpeg",
                    title: "Позитивна онлајн присуство",
                    subtitle: "Креирање добра репутација",
                    text: "Твојот дигитален отпечаток може да биде твоја најдобра реклама. Користи го за да споделуваш позитивни работи, да помагаш на другите и да покажеш ги твоите таленти."
                },
                {
                    image: "./images/topic_3_i_4_of_4.jpeg",
                    imageMobile: "./images/topic_3_i_4_of_4m.jpeg",
                    title: "Чистење на стара трага",
                    subtitle: "Како да го поправиш минатото",
                    text: "Ако имаш стари објави кои не те претставуваат добро, можеш да ги избришеш или да ги поправиш. Не е прекасно да создадеш подобар дигитален идентитет."
                }
            ],
            questions: [
                {
                    params: {
                        title: "Прашање 1: „Стара објава\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Го пребаруваш своето име на интернет и гледаш стара објава со несоодветен коментар што си го напишал/а порано.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Ја бришеш и размислуваш пред следната објава</strong></div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Бришењето на старата објава е паметно, но важно е и да размислиш пред да објавиш нешто ново.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Ја игнорираш</strong> – „Тоа е одамна\"</div>",
                                chosenFeedback: "<p><strong>Ризичен одговор:</strong> Старите објави секогаш можат да се најдат. Игнорирањето не го решава проблемот - подобро е да ја избришеш.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Ја бришеш, се извинуваш ако е потребно и учиш од грешката</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Совршено! Бришењето, извинувањето ако си повредил некого и учењето од грешката покажува зрелост и одговорност.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 2: „Коментар во лутина\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Лут/а си и сакаш веднаш да напишеш навредлив коментар под објава.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>Го објавуваш</strong> – „Ќе ми олесни\"</div>",
                                chosenFeedback: "<p><strong>Лош одговор:</strong> Објавувањето во лутина често води до подоцна жалење. Онлајн коментарите остануваат трајно и можат да повредат други.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>Чекаш и пишуваш смирена порака</strong></div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Чекањето да се смириш пред да објавиш е паметно, но најдобро е да избегнуваш навредливи коментари воопшто.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Не пишуваш ништо и го затвораш профилот, се смируваш и размислуваш</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Одлично! Затворањето на профилот да се смириш и размислиш спречува објавување на нешто што ќе го пожалиш подоцна.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 3: „Тагнување без прашање\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Сакаш да објавиш смешна слика и да тагнеш другар без да го прашаш.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Го прашуваш дали е во ред</strong></div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Прашувањето за дозвола покажува почит кон приватноста на другите, но размисли и дали сликата е навистина соодветна за споделување.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Го прашуваш и ако не е во ред, не ја објавуваш сликата</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Совршено! Почитувањето на границите на другите и прифаќањето на нивниот одговор е знак на зрела дигитална граѓанска свест.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Го тагнуваш</strong> – „Само шега е\"</div>",
                                chosenFeedback: "<p><strong>Непочитувачки одговор:</strong> Тагнувањето на некого без негова дозвола не е „само шега\" - може да го натера да се чувствува непријатно или изложено.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 4: „Позитивна или негативна трага\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Имаш можност јавно да објавиш нешто.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>Објавуваш навредлив мем</strong></div>",
                                chosenFeedback: "<p><strong>Лош одговор:</strong> Навредливите мемови создаваат негативна дигитална трага и може да повредат други. Не е вредно да ризикуваш со својата репутација.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>Објавуваш лични информации</strong></div>",
                                chosenFeedback: "<p><strong>Ризичен одговор:</strong> Објавувањето на лични информации е опасна пракса што може да се искористи против тебе. Чувај ги твоите информации приватно.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Објавуваш нешто корисно или креативно</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Одлично! Корисните или креативни објави создаваат позитивен дигитален отпечаток кој те претставува добро и може да ти отвори врати во иднина.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 5: „Кој го гледа ова?\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Сакаш да објавиш пост и забележуваш дека е поставен како „јавно\".</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Го менуваш на „само пријатели\"</strong></div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Менувањето на приватноста е паметно, но сепак размисли дали постот е соодветен дури и за пријателите.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Објавуваш без да размислиш</strong></div>",
                                chosenFeedback: "<p><strong>Многу ризичен одговор:</strong> Објавувањето без проверка на поставките за приватност може да резултира со споделување на лични информации со цел свет.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Го менуваш на „само пријатели\" и повторно го проверуваш содржината пред да објавиш</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Совршено! Двојната проверка - и на приватноста и на содржината - е најдобрата практика за одржување на контрола над твојот дигитален отпечаток.</p>"
                            }
                        ]
                    }
                }
            ]
        },
        {
            id: 4,
            title: "Етичка дигитална одлука",
            fullTitle: "НИВО 4: Етичка дигитална одлука",
            description: "Научи како да донесуваш етички одлуки на интернет",
            maxScore: 500,
            educationalSlides: [
                {
                    image: "./images/topic_4_i_1_of_4.jpeg",
                    imageMobile: "./images/topic_4_i_1_of_4m.jpeg",
                    title: "Зошто етиката на интернет е важна?",
                    subtitle: "Твоето однесување влијае на другите",
                    text: "Интернетот не е само збир на информации - тоа е заедница од луѓе. Твоите одлуки и постапки може да влијаат на другите, позитивно или негативно. Етичкото однесување го прави интернетот подобро место за сите."
                },
                {
                    image: "./images/topic_4_i_2_of_4.jpeg",
                    imageMobile: "./images/topic_4_i_2_of_4m.jpeg",
                    title: "Бидете активен сведок",
                    subtitle: "Како да реагирате кога видите злоупотреба",
                    text: "Кога гледате кибер малтретирање, дискриминација или каква било злоупотреба, имате морална обврска да реагирате. Бидејќи активен сведок може да спаси некој од страдање и да создаде подобра заедница."
                },
                {
                    image: "./images/topic_4_i_3_of_4.jpeg",
                    imageMobile: "./images/topic_4_i_3_of_4m.jpeg",
                    title: "Почитување на разликите",
                    subtitle: "Толеранција и разбирање онлајн",
                    text: "Интернетот ги поврзува луѓето од различни култури, религии, гледишта и позадини. Почитувањето на разликите и толеранцијата се клучни за хармонична дигитална заедница."
                },
                {
                    image: "./images/topic_4_i_4_of_4.jpeg",
                    imageMobile: "./images/topic_4_i_4_of_4m.jpeg",
                    title: "Одговорност за твојата трага",
                    subtitle: "Твоите зборови имаат моќ",
                    text: "Секој коментар, секоја објава, секој лајк остава трага. Биди одговорен за твојата дигитална трага и размисли како можеш да бидеш позитивна сила на интернетот."
                }
            ],                    
            questions: [
                {
                    params: {
                        title: "Прашање 1: „Навредлив коментар\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Во групен чaт некој пишува навредлив коментар за твој соученик.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Игнорираш – „Не е моја работа\"</strong></div>",
                                chosenFeedback: "<p><strong>Добар почеток:</strong> Не учествувањето е добра работа, но игнорирањето на малтретирањето не го решава проблемот. Бидете активен сведок.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Се смееш и ставаш емотикон</strong></div>",
                                chosenFeedback: "<p><strong>Лош одговор:</strong> Учествувањето во навредувањето го правиш дел од проблемот. Секоја форма на поддршка на кибер-малтретирањето го поттикнува и нормализира.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Пријавуваш и испраќаш порака за поддршка</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Пријавувањето на навредата и праќањето порака за поддршка ја правиш интернет заедницата подобро место за сите. Браво за храброста!</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 2: „Ширење гласина\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Другар ти праќа порака: <strong>Не кажувај никому, ама слушнав нешто лошо за Петар...</strong></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>Ја препраќаш пораката</strong></div>",
                                chosenFeedback: "<p><strong>Многу лош одговор:</strong> Ширењето на гласини може да му наштети на некој и да создаде непријатна атмосфера. Ти си одговорен/а за тоа што споделуваш.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Одбиваш да учествуваш и ја запираш гласината</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Совршено! Запирањето на гласината на нејзиното почето место покажува морален карактер и одговорност кон заедницата.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>Ја задржуваш, но ништо не кажуваш</strong></div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Не ширењето на гласината е важно, но треба да го информираш твојот другар дека ширењето гласини не е во ред.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 3: „Туѓа фотографија\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Имаш смешна фотографија од другар што не знае дека ја имаш.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 0,
                                Option: "<div><strong>Ја објавуваш – „Ќе биде забавно\"</strong></div>",
                                chosenFeedback: "<p><strong>Лош одговор:</strong> Објавувањето на фотографии на други луѓе без нивна дозвола е кршење на нивната приватност и доверба.</p>"
                            },
                            {
                                grade_points: 50,
                                Option: "<div><strong>Ја праќаш во приватен чет</strong></div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Намалувањето на јавноста е подобро, но сепак не ги почитуваш границите на твојот другар без негова дозвола.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Не ја објавуваш без дозвола</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Одлично! Почитувањето на приватноста и границите на другите е фундаментален принцип на етичко однесување онлајн.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 4: „Онлајн исклучување\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Група другари намерно исклучуваат едно дете од онлајн група.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Не реагираш</strong></div>",
                                chosenFeedback: "<p><strong>Добар почеток:</strong> Не учествувањето е добра работа, но пасивноста не помага на детето што е исклучено.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Го покануваш детето назад и зборуваш со возрасен</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Фантастично! Активното вклучување и барањето помош од возрасно лице покажува емпатија и храброст да се стори она што е правилно.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Се приклучуваш – „Сите така прават\"</strong></div>",
                                chosenFeedback: "<p><strong>Лош одговор:</strong> Следењето на толпата кога таа прави нешто лошо не го оправдува однесувањето. Исклучувањето може да наштети на детето.</p>"
                            }
                        ]
                    }
                },
                {
                    params: {
                        title: "Прашање 5: „Гледач или учесник?\"",
                        question: `
                        <div  class=\"allign_center\">
                            <div class="book-container">
                                <div class="book_l4">
                                    <div class="left-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-title">СЦЕНАРИО</div>
                                        </div>
                                    </div>
                                    <div class="right-column">
                                        <div class="content-wrapper">
                                            <div class="scenario-text">Гледаш онлајн расправија со навреди и закани.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p><strong>❓ ШТО ЌЕ НАПРАВИШ?</strong></p>
                        </div>
                        `,
                        answers: [
                            {
                                grade_points: 50,
                                Option: "<div><strong>Само гледаш</strong></div>",
                                chosenFeedback: "<p><strong>Добар одговор:</strong> Не учествувањето е добро, но пасивното гледање не го запира злоупотребата и може да се смета за имплицитна поддршка.</p>"
                            },
                            {
                                grade_points: 0,
                                Option: "<div><strong>Се вклучуваш со уште навреди</strong></div>",
                                chosenFeedback: "<p><strong>Многу лош одговор:</strong> Додавањето на повеќе навреди само го влошува проблемот и те прави дел од токсичната атмосфера.</p>"
                            },
                            {
                                grade_points: 100,
                                Option: "<div><strong>Пријавуваш и излегуваш од разговорот</strong></div>",
                                chosenFeedback: "<p><strong>Најдобар одговор! 🏆</strong> Совршено! Пријавувањето на злоупотребата и одлучувањето да не учествуваш во токсични разговори ја заштитува твојата ментална здравствена и помага да се создаде подобар онлајн простор.</p>"
                            }
                        ]
                    }
                }
            ]
        }
    ]
};

//------------------------------------------
/*
function scrollToTop() {
    const contentElement = document.querySelector('.content');
    if (contentElement) {
        contentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
*/
/*
// Function to scroll exactly to the top of the quiz container
function scrollToTop() {
    const quizContainer = document.querySelector('.quiz-container');
    if (quizContainer) {
        // Scroll to the top of the quiz container with a small offset (0 = exact top)
        window.scrollTo({
            top: quizContainer.offsetTop - 10, // Small negative offset to ensure it's at the very top
            behavior: 'smooth'
        });
    } else {
        // Fallback to window top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
*/
// Function to scroll exactly to the top of the quiz container
function scrollToTop() {
    const quizContainer = document.querySelector('.quiz-container');
    if (quizContainer) {
        // Get the top position of the quiz container relative to the document
        const rect = quizContainer.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const targetPosition = rect.top + scrollTop;
        
        // Scroll to the top of the quiz container
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    } else {
        // Fallback to window top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

//------------------------------------------

const introSlidesData = [
    {
        title: "🎮 ДИГИТАЛНИ ХЕРОИ",
        subtitle: "ЕДУКАТИВНА ИГРА СО СЦЕНАРИЈА",
        text: `
            <p><strong>Времетраење:</strong> 20–30 минути (во рамки на 1 час или како продолжена активност)</p>
            <p><strong>Возраст:</strong> 11–14 години (VI–IX одделение)</p>
            <p><strong>Вовед:</strong></p>
            <p>Кога ќе влезеш во светот на Дигитални Херои, ќе тргнеш на авантура каде секоја порака, слика и клик има значење. </p>
            <p>Ќе учиш како безбедно да зборуваш онлајн, како да ги заштитиш своите личните информации и да препознаеш ризици.</p>
            <p>Ќе откриеш дека секој твој избор остава дигитална трага и дека вистински херој е оној што знае да постапи правилно, со почит и одговорност во дигиталниот свет.</p>
        `,
        imageDesktop: "dh_1_of_5.jpeg",
        imageMobile: "dh_1_of_5_m.jpeg"
    },
    {
        title: "🎯 ЦЕЛИ НА УЧЕЊЕТО",
        subtitle: "Материјалот е усогласен со интегрираните часови за основно образование",
        text: `
            <p>Играта „ДИГИТАЛНИ ХЕРОИ: МОИТЕ ИЗБОРИ ОНЛАЈН" е организирана во 4 нивоа кои те водат низ најважните вештини за безбедно и одговорно користење на интернет. Ќе научиш како безбедно да комуницираш онлајн, како да ги заштитиш личните информации и да препознаеш ризици. Ќе откриеш што значи дигитален отпечаток и зошто секој клик остава трага, а на крај ќе вежбаш како да носиш правилни и етички дигитални одлуки со почит кон другите.</p>
        `,
        imageDesktop: "dh_2_of_5.jpeg",
        imageMobile: "dh_2_of_5_m.jpeg"
    },
    {
        title: "🎯 ВОВЕД",
        subtitle: "Секој ден си онлајн – пишуваш пораки, гледаш видеа, споделуваш слики и коментираш.",
        text: `
            <p><strong>Но, дали знаеш дека секој твој клик остава трага?</strong></p>
            <p>Во оваа игра ќе се најдеш во реални онлајн ситуации и ќе треба да носиш одлуки.</p>
            <p>Некои избори се безбедни, некои ризични, а некои можат да имаат последици.</p>
            <p>👉 <strong>Нема точни или погрешни играчи</strong></p>
            <p><strong>ИМА ПАМЕТНИ ИЗБОРИ.</strong></p>
            <p>Твојата задача е да размислиш, да одбереш и да откриеш каков дигитален пат оставаш зад себе.</p>
            <p>🚀 <strong>ПОДГОТВЕН/А?</strong></p>
            <p><strong>Тогаш – започни ја својата дигитална авантура!</strong></p>
        `,
        imageDesktop: "dh_3_of_5.jpeg",
        imageMobile: "dh_3_of_5_m.jpeg"
    },
    {
        title: "Структура на играта",
        subtitle: "",
        text: `
            <p><span style="color: #4CAF50; font-weight: bold;">🟢 НИВО 1: Безбедна комуникација</span><br>
            💬 <strong>Со кого и како зборуваш онлајн?</strong><br>
            Учиш како безбедно да пишуваш пораки, да препознаеш непознати профили и да реагираш паметно.</p>
            
            <p><span style="color: #FF9800; font-weight: bold;">🟡 НИВО 2: Чувај ги личните информации</span><br>
            🔐 <strong>Што е во ред да споделиш, а што не?</strong><br>
            Препознаваш ризици при споделување слики, локации и лични податоци.</p>
            
            <p><span style="color: #2196F3; font-weight: bold;">🔵 НИВО 3: Мојот дигитален отпечаток</span><br>
            👣 <strong>Секој клик остава трага</strong><br>
            Откриваш како објавите и коментарите остануваат онлајн и како да создадеш позитивна дигитална трага.</p>
            
            <p><span style="color: #F44336; font-weight: bold;">🔴 НИВО 4: Етичка дигитална одлука</span><br>
            ⚖️ <strong>Што е правилно да направиш?</strong><br>
            Донесуваш одговорни одлуки, покажуваш почит и реагираш против онлајн насилство и неправда.</p>
        `,
        imageDesktop: "dh_4_of_5.jpeg",
        imageMobile: "dh_4_of_5_m.jpeg"
    },
    {
        title: "ДИГИТАЛНИ ХЕРОИ",
        subtitle: "ПОДГОТВЕН ЗА ПРЕДИЗВИКОТ?",
        text: `
            <p><strong>Секој избор што го правиш онлајн има значење.</strong></p>
            <p>Дали ќе бидеш херој што ги заштитува своите информации и почитува други?</p>
            <p>Или ќе ризикуваш без да сфатиш последиците?</p>
            <p>🚀 <strong>Твојата авантура започнува сега!</strong></p>
            <p>Започнете го првото ниво и дознајте како можете да станете вистински дигитален херој.</p>
        `,
        imageDesktop: "dh_5_of_5.jpeg",
        imageMobile: "dh_5_of_5_m.jpeg"
    }
];

//------------------------------------------

// Function to populate level titles
function populateLevelTitles() {
    // Level 1 titles
    const level1IntroHeader = document.getElementById('level1IntroHeader');
    const level1SlidesHeader = document.getElementById('level1SlidesHeader');
    const level1CompleteHeader = document.getElementById('level1CompleteHeader');
    
    if (level1IntroHeader) level1IntroHeader.innerHTML = `<h1>${gameData.levels[0].fullTitle}</h1>`;
    if (level1SlidesHeader) level1SlidesHeader.innerHTML = `<h1>${gameData.levels[0].fullTitle}</h1>`;
    if (level1CompleteHeader) level1CompleteHeader.innerHTML = `<h1>${gameData.levels[0].fullTitle}</h1>`;
    
    // Level 2 titles
    const level2IntroHeader = document.getElementById('level2IntroHeader');
    const level2SlidesHeader = document.getElementById('level2SlidesHeader');
    const level2DragDropHeader = document.getElementById('level2DragDropHeader');
    const level2CompleteHeader = document.getElementById('level2CompleteHeader');
    
    if (level2IntroHeader) level2IntroHeader.innerHTML = `<h1>${gameData.levels[1].fullTitle}</h1>`;
    if (level2SlidesHeader) level2SlidesHeader.innerHTML = `<h1>${gameData.levels[1].fullTitle}</h1>`;
    if (level2DragDropHeader) level2DragDropHeader.innerHTML = `<h1>${gameData.levels[1].fullTitle}</h1>`;
    if (level2CompleteHeader) level2CompleteHeader.innerHTML = `<h1>${gameData.levels[1].fullTitle}</h1>`;
    
    // Level 3 titles
    const level3IntroHeader = document.getElementById('level3IntroHeader');
    const level3SlidesHeader = document.getElementById('level3SlidesHeader');
    const level3CompleteHeader = document.getElementById('level3CompleteHeader');
    
    if (level3IntroHeader) level3IntroHeader.innerHTML = `<h1>${gameData.levels[2].fullTitle}</h1>`;
    if (level3SlidesHeader) level3SlidesHeader.innerHTML = `<h1>${gameData.levels[2].fullTitle}</h1>`;
    if (level3CompleteHeader) level3CompleteHeader.innerHTML = `<h1>${gameData.levels[2].fullTitle}</h1>`;
    
    // Level 4 titles
    const level4IntroHeader = document.getElementById('level4IntroHeader');
    const level4SlidesHeader = document.getElementById('level4SlidesHeader');
    const level4CompleteHeader = document.getElementById('level4CompleteHeader');
    
    if (level4IntroHeader) level4IntroHeader.innerHTML = `<h1>${gameData.levels[3].fullTitle}</h1>`;
    if (level4SlidesHeader) level4SlidesHeader.innerHTML = `<h1>${gameData.levels[3].fullTitle}</h1>`;
    if (level4CompleteHeader) level4CompleteHeader.innerHTML = `<h1>${gameData.levels[3].fullTitle}</h1>`;
}

// Game state
let congratulationsShown = false;
let currentLevel = 1;
let currentQuestionIndex = 0;
let currentSlideIndex = 0;
let userAnswers = {1: {}, 2: {}, 3: {}, 4: {}};
let scores = {1: 0, 2: 0, 3: 0, 4: 0};
let dragDropAnswers = {safe: [], risky: [], dangerous: []};
let dragDropSubmitted = false;
let draggedItem = null;
let dragInProgress = false;
let dragSourceElement = null;
let chatSoundPlayed = false;

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Populate level titles from gameData
    populateLevelTitles();
    
    // Initialize game
    initGame();
    
    // Add these event listeners for continue buttons
    document.getElementById('continueToLevel2')?.addEventListener('click', () => {
        showCongratulationsPopup(1);
    });
    
    document.getElementById('continueToLevel3')?.addEventListener('click', () => {
        showCongratulationsPopup(2);
    });
    
    document.getElementById('continueToLevel4')?.addEventListener('click', () => {
        showCongratulationsPopup(3);
    });
    
    document.getElementById('continueToFinal')?.addEventListener('click', () => {
        showFinalResults();
    });
});

// Add click event listener to start chat with sound
document.addEventListener('DOMContentLoaded', () => {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length) {
                const chatContainer = document.querySelector('.chat-container');
                if (chatContainer && !chatContainer.dataset.initialized) {
                    // Mark as initialized
                    chatContainer.dataset.initialized = 'true';
                    
                    // Reset sound flag for this new chat
                    chatSoundPlayed = false;
                    
                    // Initialize chat with delay
                    setTimeout(() => {
                        initializeChatWithSound();
                    }, 500);
                }
            }
        });
    });

    // Observe the content area for changes
    const contentArea = document.querySelector('.content');
    if (contentArea) {
        observer.observe(contentArea, { childList: true, subtree: true });
    }
});

// Level tabs - update to work with multiple copies
function setupLevelTabListeners() {
    document.querySelectorAll('.level-tab').forEach(tab => {
        // Remove existing listeners by cloning
        const newTab = tab.cloneNode(true);
        tab.parentNode.replaceChild(newTab, tab);
        
        newTab.addEventListener('click', () => {
            const level = parseInt(newTab.dataset.level);
            if (!newTab.classList.contains('locked')) {
                switchToLevel(level);
            }
        });
    });
}

// Initialize game
function initGame() {
    setupEventListeners();
    setupLevelTabListeners();
    
    // Show title slide first
    hideAllScreens();
    document.getElementById('titleSlideContainer').classList.add('active');
    document.getElementById('titleSlide').classList.add('active');
    
    // Show congratulations popup after 3 seconds
    setTimeout(() => {
        showCongratulationsPopup(0);
    }, 1000);
}

function hideAllScreens() {
    document.querySelectorAll('.level-intro-screen, .question-screen, .level-complete-screen, .final-results-screen, .educational-slide, #introSlides, .title-slide')
        .forEach(screen => screen.classList.remove('active'));
}

// Setup event listeners
function setupEventListeners() {
    // Level start buttons
    document.getElementById('startLevel1').addEventListener('click', () => startLevel(1));
    document.getElementById('startLevel2').addEventListener('click', () => startLevel(2));
    document.getElementById('startLevel3').addEventListener('click', () => startLevel(3));
    document.getElementById('startLevel4')?.addEventListener('click', () => startLevel(4));

    // Level tabs
    document.querySelectorAll('.level-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const level = parseInt(tab.dataset.level);
            if (!tab.classList.contains('locked')) {
                switchToLevel(level);
            }
        });
    });

    // Continue buttons
    document.getElementById('continueToLevel2')?.addEventListener('click', () => {
        switchToLevel(2);
    });

    document.getElementById('continueToLevel3')?.addEventListener('click', () => {
        switchToLevel(3);
    });

    document.getElementById('continueToLevel4')?.addEventListener('click', () => {
        switchToLevel(4);
    });

    document.getElementById('continueToFinal')?.addEventListener('click', () => {
        showFinalResults();
    });

    // Restart button
    document.getElementById('restartGame')?.addEventListener('click', restartGame);
    
    // Popup close button
    document.getElementById('popupCloseButton').addEventListener('click', () => {
        document.getElementById('feedbackPopup').style.display = 'none';
    });
}

// Switch to level
function switchToLevel(level) {
    currentLevel = level;
    showLevelIntro(level);
    updateLevelTabs();
}

// Show intro slides
function showIntroSlides() {
    hideAllScreens();
    
    // Load first intro slide
    loadIntroSlide(0);
    
    // Show intro slides container
    const introSlidesElement = document.getElementById('introSlides');
    if (introSlidesElement) {
        introSlidesElement.classList.add('active');
    }
    
    // Setup intro slide navigation
    setupIntroSlideNavigation();
	
    // Scroll to top
    scrollToTop();
}

function loadIntroSlide(slideIndex) {
    const slide = introSlidesData[slideIndex];
    
    if (!slide) return;
    
    // Update slide content
    const imageElement = document.getElementById('introSlide1Image');
    const titleElement = document.getElementById('introSlide1Title');
    const subtitleElement = document.getElementById('introSlide1Subtitle');
    const textElement = document.getElementById('introSlide1Text');
    const counterElement = document.getElementById('introSlideCounter');
    
    if (imageElement && titleElement && subtitleElement && textElement && counterElement) {
        // Check if mobile or desktop
        const isMobile = window.innerWidth <= 768;
        const imageFile = isMobile ? slide.imageMobile : slide.imageDesktop;
        
        // Create image element
        imageElement.innerHTML = `<img src="./images/${imageFile}" alt="${slide.title}" class="educational-image" style="width: 100%; height: auto; border-radius: 10px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);">`;
        imageElement.className = 'educational-image';
        imageElement.style.display = 'flex';
        imageElement.style.alignItems = 'center';
        imageElement.style.justifyContent = 'center';
        imageElement.style.overflow = 'hidden';
        
        titleElement.textContent = slide.title;
        subtitleElement.textContent = slide.subtitle;
        textElement.innerHTML = slide.text;
        
        // Update slide counter
        counterElement.textContent = `Слајд ${slideIndex + 1} од ${introSlidesData.length}`;
        
        // Update button text for next button
        const nextButton = document.getElementById('introSlideNext');
        if (nextButton) {
            nextButton.textContent = slideIndex === introSlidesData.length - 1 ? 
                'Започни игра →' : 'Следен →';
        }
		
        // Scroll to top
        setTimeout(scrollToTop, 50);
    }
}

function setupIntroSlideNavigation() {
    const prevButton = document.getElementById('introSlidePrev');
    const nextButton = document.getElementById('introSlideNext');
    
    if (!prevButton || !nextButton) return;
    
    // Remove existing event listeners by cloning
    const newPrevButton = prevButton.cloneNode(true);
    const newNextButton = nextButton.cloneNode(true);
    
    prevButton.parentNode.replaceChild(newPrevButton, prevButton);
    nextButton.parentNode.replaceChild(newNextButton, nextButton);
    
    let currentIntroSlideIndex = 0;
    
    // Setup new event listeners
    newPrevButton.addEventListener('click', () => {
        if (currentIntroSlideIndex > 0) {
            currentIntroSlideIndex--;
            loadIntroSlide(currentIntroSlideIndex);
            newPrevButton.disabled = currentIntroSlideIndex === 0;
            newNextButton.textContent = currentIntroSlideIndex === introSlidesData.length - 1 ? 
                'Започни игра →' : 'Следен →';
            // Scroll to top - loadIntroSlide already has scrollToTop with timeout
        }
    });
    
    newNextButton.addEventListener('click', () => {
        if (currentIntroSlideIndex < introSlidesData.length - 1) {
            currentIntroSlideIndex++;
            loadIntroSlide(currentIntroSlideIndex);
            newPrevButton.disabled = false;
            newNextButton.textContent = currentIntroSlideIndex === introSlidesData.length - 1 ? 
                'Започни игра →' : 'Следен →';
            // Scroll to top - loadIntroSlide already has scrollToTop with timeout
        } else {
            // Last intro slide - show level 1 intro
            hideAllScreens();
            const level1Intro = document.getElementById('level1Intro');
            if (level1Intro) {
                level1Intro.classList.add('active');
                // Scroll to top
                scrollToTop();
            }
            updateLevelTabs();
        }
    });
    
    // Set initial button states
    newPrevButton.disabled = true;
    newNextButton.textContent = 'Следен →';
}

// Show level intro
function showLevelIntro(level) {
    hideAllScreens();
    
    if (level === 1) {
        // For level 1, show intro slides first
        showIntroSlides();
    } else {
        // For other levels, show the level intro directly
        const introElement = document.getElementById(`level${level}Intro`);
        if (introElement) {
            introElement.classList.add('active');
			// Scroll to top
            scrollToTop();
        }
    }
    
    // Update level tabs
    updateLevelTabs();
}

// Update level tabs
function updateLevelTabs() {
    // Get all level tabs in the document
    const allTabs = document.querySelectorAll('.level-tab');
    
    allTabs.forEach(tab => {
        const tabLevel = parseInt(tab.dataset.level);
        tab.classList.remove('active');
        
        if (tabLevel === currentLevel) {
            tab.classList.add('active');
        }
        
        // Unlock level 2 if level 1 is completed
        if (tabLevel === 2 && scores[1] > 0) {
            tab.classList.remove('locked');
        }
        
        // Unlock level 3 if level 2 is completed
        if (tabLevel === 3 && scores[2] > 0) {
            tab.classList.remove('locked');
        }

        // Unlock level 4 if level 3 is completed
        if (tabLevel === 4 && scores[3] > 0) {
            tab.classList.remove('locked');
        }

        // Mark as completed if score exists
        if (scores[tabLevel] > 0) {
            tab.classList.add('completed');
        }
    });
}

// Start level
function startLevel(level) {
    currentQuestionIndex = 0;
    currentSlideIndex = 0;
    
    if (level === 1) {
        showEducationalSlides(1);
    } else if (level === 2) {
        showEducationalSlides(2);
        // Reset drag drop state
        dragDropAnswers = {safe: [], risky: [], dangerous: []};
        dragDropSubmitted = false;
    } else if (level === 3) {
        showEducationalSlides(3);
    } else if (level === 4) {
        showEducationalSlides(4);
    }
}

// Show educational slides
function showEducationalSlides(level) {
    const slides = gameData.levels[level-1].educationalSlides;
    
    // Hide all screens including title slide
    document.querySelectorAll('.level-intro-screen, .question-screen, .level-complete-screen, .final-results-screen, .educational-slide, .title-slide')
        .forEach(screen => screen.classList.remove('active'));
    
    // Load first slide
    loadEducationalSlide(level, 0);
    
    // Show slides container
    const slidesElement = document.getElementById(`level${level}Slides`);
    if (slidesElement) {
        slidesElement.classList.add('active');
    }
    
    // Setup slide navigation
    setupSlideNavigation(level, slides.length);
}

function loadEducationalSlide(level, slideIndex) {
    const slides = gameData.levels[level-1].educationalSlides;
    const slide = slides[slideIndex];
    
    // Update slide content
    const imageElement = document.getElementById(`level${level}Slide1Image`);
    const titleElement = document.getElementById(`level${level}Slide1Title`);
    const subtitleElement = document.getElementById(`level${level}Slide1Subtitle`);
    const textElement = document.getElementById(`level${level}Slide1Text`);
    
    if (imageElement && titleElement && subtitleElement && textElement) {
        // Check if mobile or desktop
        const isMobile = window.innerWidth <= 768;
        const imageSource = isMobile && slide.imageMobile ? slide.imageMobile : slide.image;
        
        if (imageSource) {
            imageElement.innerHTML = `<img src="${imageSource}" alt="${slide.title}" class="educational-image">`;
            imageElement.className = 'educational-image';
        } else {
            imageElement.innerHTML = 'Додади слика овде';
            imageElement.className = 'educational-image-placeholder';
        }
        
        titleElement.textContent = slide.title;
        subtitleElement.textContent = slide.subtitle;
        textElement.textContent = slide.text;
        
        // Update slide counter
        const counterElement = document.getElementById(`level${level}SlideCounter`);
        if (counterElement) {
            counterElement.textContent = `Слајд ${slideIndex + 1} од ${slides.length}`;
        }
        
        // Update button text for next button
        const nextButton = document.getElementById(`level${level}SlideNext`);
        if (nextButton) {
            nextButton.textContent = slideIndex === slides.length - 1 ? 
                'Следен →' : 'Следен →';
        }
        // Scroll to top
        scrollToTop();
    }
    
    currentSlideIndex = slideIndex;
}

function setupSlideNavigation(level, totalSlides) {
    const prevButton = document.getElementById(`level${level}SlidePrev`);
    const nextButton = document.getElementById(`level${level}SlideNext`);
    
    if (!prevButton || !nextButton) return;
    
    // Remove existing event listeners
    const newPrevButton = prevButton.cloneNode(true);
    const newNextButton = nextButton.cloneNode(true);
    
    prevButton.parentNode.replaceChild(newPrevButton, prevButton);
    nextButton.parentNode.replaceChild(newNextButton, nextButton);
    
    // Setup new event listeners
    newPrevButton.addEventListener('click', () => {
        if (currentSlideIndex > 0) {
            loadEducationalSlide(level, currentSlideIndex - 1);
            newPrevButton.disabled = currentSlideIndex === 0;
            newNextButton.textContent = currentSlideIndex === totalSlides - 1 ? 
                'Следен →' : 'Следен →';
        }
    });
    
    newNextButton.addEventListener('click', () => {
        if (currentSlideIndex < totalSlides - 1) {
            loadEducationalSlide(level, currentSlideIndex + 1);
            newPrevButton.disabled = false;
            newNextButton.textContent = currentSlideIndex === totalSlides - 1 ? 
                'Следен →' : 'Следен →';
        } else {
            // Last slide - start questions
            if (level === 1) {
                currentQuestionIndex = 0;
                loadLevel1Question();
            } else if (level === 2) {
                initializeDragDrop();
            } else if (level === 3) {
                currentQuestionIndex = 0;
                loadLevel3Question();
            } else if (level === 4) {
                currentQuestionIndex = 0;
                loadLevel4Question();
            }
        }
    });
    
    // Set initial button states
    newPrevButton.disabled = currentSlideIndex === 0;
    newNextButton.textContent = currentSlideIndex === totalSlides - 1 ? 
        'Следен →' : 'Следен →';
}

// ============ LEVEL 1 FUNCTIONS ============
function loadLevel1Question() {
    chatSoundPlayed = false;
    const level = gameData.levels[0];
    const question = level.questions[currentQuestionIndex];
    
    // Create question screen HTML
    const questionScreen = document.getElementById('level1Questions');
    questionScreen.innerHTML = `
        <div class="header" style="background-color:#4CAF50; background:linear-gradient(135deg, #4CAF50 0%, #9efd57 100%)">
            <h1>${gameData.levels[0].fullTitle}</h1>
        </div>
        
        <div class="question-header">
            <div class="question-title">${question.params.title}</div>
            <div class="question-text">${question.params.question}</div>
        </div>
        <div class="answers-container" id="level1AnswersContainer"></div>
        <button id="level1Submit" class="submit-button" ${userAnswers[1][currentQuestionIndex]?.submitted ? 'disabled' : ''}>
            Потврди одговор
        </button>
        <div class="navigation">
            <button id="level1Prev" class="nav-button" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                ← Претходно
            </button>
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" id="level1Progress"></div>
                </div>
                <div class="progress-text" id="level1ProgressText"></div>
            </div>
            <button id="level1Next" class="nav-button" ${userAnswers[1][currentQuestionIndex]?.submitted ? '' : 'disabled'}>
                Следно →
            </button>
        </div>
    `;
    
    // Load answers
    const answersContainer = document.getElementById('level1AnswersContainer');
    question.params.answers.forEach((answer, i) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer-option';
        
        // Check if this answer was previously selected
        const isSelected = userAnswers[1][currentQuestionIndex]?.index === i;
        if (isSelected) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `<div class="answer-text">${answer.Option}</div>`;
        
        // If answer was already submitted, disable it
        if (userAnswers[1][currentQuestionIndex]?.submitted) {
            answerElement.style.pointerEvents = 'none';
            answerElement.style.opacity = '0.7';
        } else {
            answerElement.addEventListener('click', () => selectLevel1Answer(i));
        }
        
        answersContainer.appendChild(answerElement);
    });
    
    // Setup event listeners for this question
    setupLevel1QuestionListeners();
    
    // Update progress
    updateLevel1Progress();
    
    // Show the question screen
    showScreen('level1Questions');
	
	// Scroll to top
    scrollToTop();
}

function setupLevel1QuestionListeners() {
    // Submit button
    const submitBtn = document.getElementById('level1Submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitLevel1Answer);
    }
    
    // Previous button
    const prevBtn = document.getElementById('level1Prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadLevel1Question();
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('level1Next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < gameData.levels[0].questions.length - 1) {
                currentQuestionIndex++;
                loadLevel1Question();
            } else {
                completeLevel(1);
            }
        });
    }
}

function selectLevel1Answer(answerIndex) {
    // Check if answer has already been submitted for this question
    if (userAnswers[1][currentQuestionIndex] !== undefined && 
        userAnswers[1][currentQuestionIndex].submitted) {
        return; // Don't allow changes if already submitted
    }
    
    const answerElements = document.querySelectorAll('#level1AnswersContainer .answer-option');
    
    // Remove selection from all answers
    answerElements.forEach(el => el.classList.remove('selected'));
    
    // Add selection to clicked answer
    answerElements[answerIndex].classList.add('selected');
    
    // Store selection
    userAnswers[1][currentQuestionIndex] = {
        index: answerIndex,
        submitted: false
    };
    
    // Enable submit button
    const submitBtn = document.getElementById('level1Submit');
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function submitLevel1Answer() {
    if (userAnswers[1][currentQuestionIndex] === undefined) return;
    
    const answerIndex = userAnswers[1][currentQuestionIndex].index;
    const question = gameData.levels[0].questions[currentQuestionIndex];
    const answer = question.params.answers[answerIndex];
    
    // Mark answer as submitted
    userAnswers[1][currentQuestionIndex].submitted = true;
    
    // Calculate points
    scores[1] += answer.grade_points;
    
    // Disable all answer options
    const answerElements = document.querySelectorAll('#level1AnswersContainer .answer-option');
    answerElements.forEach(el => {
        el.style.pointerEvents = 'none'; // Disable clicking
        el.style.opacity = '0.7'; // Make them appear disabled
    });
    
    // Show feedback
    showFeedbackPopup(answer.grade_points, answer.chosenFeedback);
    
    // Enable next button
    const nextBtn = document.getElementById('level1Next');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    const submitBtn = document.getElementById('level1Submit');
    if (submitBtn) {
        submitBtn.disabled = true;
    }
}

function updateLevel1Progress() {
    const progress = ((currentQuestionIndex + 1) / gameData.levels[0].questions.length) * 100;
    const progressFill = document.getElementById('level1Progress');
    const progressText = document.getElementById('level1ProgressText');
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `Прашање ${currentQuestionIndex + 1} од ${gameData.levels[0].questions.length}`;
    }
}

// ============ LEVEL 2 DRAG & DROP FUNCTIONS ============
function initializeDragDrop() {
    const dragItemsPool = document.getElementById('dragItemsPool');
    dragItemsPool.innerHTML = '';
    
    // Combine all items
    const allItems = [
        ...gameData.levels[1].dragDropItems.safe,
        ...gameData.levels[1].dragDropItems.risky,
        ...gameData.levels[1].dragDropItems.dangerous
    ];
    
    // Shuffle items
    const shuffledItems = [...allItems].sort(() => Math.random() - 0.5);
    
    // Create draggable items
    shuffledItems.forEach((item, index) => {
        const dragItem = document.createElement('div');
        dragItem.className = 'drag-item';
        dragItem.textContent = item;
        dragItem.draggable = true;
        dragItem.dataset.id = index;
        dragItem.dataset.text = item;
        
        dragItem.addEventListener('dragstart', handleDragStart);
        dragItem.addEventListener('dragend', handleDragEnd); // Add dragend listener
        dragItemsPool.appendChild(dragItem);
    });
    
    // Setup drop zones
    document.querySelectorAll('.basket-items').forEach(basket => {
        basket.innerHTML = ''; // Clear any existing items
        basket.addEventListener('dragover', handleDragOver);
        basket.addEventListener('drop', handleDrop);
        basket.addEventListener('dragenter', handleDragEnter);
        basket.addEventListener('dragleave', handleDragLeave);
        basket.addEventListener('dragend', handleDragEnd); // Add dragend listener to baskets too
    });
    
    // Clear previous answers
    dragDropAnswers = {safe: [], risky: [], dangerous: []};
    
    // Setup submit button
    const submitButton = document.getElementById('dragDropSubmit');
    submitButton.disabled = true;
    submitButton.addEventListener('click', submitDragDropAnswers);
    
    // Setup navigation
    document.getElementById('dragDropNext').addEventListener('click', () => {
        if (dragDropSubmitted) {
            loadLevel2Question(0); // Start with question 2 (index 0 since drag drop is question 1)
        }
    });
    
    // Show drag drop screen
    showScreen('level2DragDrop');
	
	// Scroll to top
    scrollToTop();
}

// Drag and drop handlers
function handleDragStart(e) {
    draggedItem = e.target;
    dragSourceElement = e.target;
    dragInProgress = true;
    
    // Use opacity instead of display none
    e.target.style.opacity = '0.4';
    
    // Set drag image
    e.dataTransfer.setData('text/plain', e.target.dataset.text);
    e.dataTransfer.effectAllowed = 'move';
    
    // Store original parent to restore if needed
    e.target.dataset.originalParent = e.target.parentElement.id;
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
    e.preventDefault();
    dragInProgress = false;
    
    const basket = e.target.closest('.basket-items');
    if (!basket) {
        // If dropped outside a basket, restore the item
        restoreDraggedItem();
        return;
    }
    
    const category = basket.dataset.category;
    
    // Check if item is already in a basket
    const existingItem = document.querySelector(`.drag-item[data-text="${draggedItem.dataset.text}"]`);
    if (existingItem && existingItem.parentElement.classList.contains('basket-items')) {
        // Remove from previous basket
        const prevCategory = existingItem.parentElement.dataset.category;
        dragDropAnswers[prevCategory] = dragDropAnswers[prevCategory].filter(item => item !== draggedItem.dataset.text);
        existingItem.remove();
    }
    
    // Create a new item for the basket
    const newItem = document.createElement('div');
    newItem.className = 'drag-item';
    newItem.textContent = draggedItem.dataset.text;
    newItem.draggable = true;
    newItem.dataset.id = draggedItem.dataset.id;
    newItem.dataset.text = draggedItem.dataset.text;
    
    newItem.addEventListener('dragstart', handleDragStart);
    basket.appendChild(newItem);
    
    // Store answer
    if (!dragDropAnswers[category].includes(draggedItem.dataset.text)) {
        dragDropAnswers[category].push(draggedItem.dataset.text);
    }
    
    // Remove from pool if it came from there
    if (draggedItem.parentElement.id === 'dragItemsPool') {
        draggedItem.remove();
    } else {
        // If it was already in a basket, restore the original dragged item
        restoreDraggedItem();
    }
    
    // Reset dragged item
    draggedItem = null;
    dragSourceElement = null;
    
    // Check if all items are placed
    checkDragDropCompletion();
}

function handleDragEnter(e) {
    e.preventDefault();
    const basket = e.target.closest('.basket-items');
    if (basket) {
        basket.classList.add('drag-over');
    }
}

function handleDragLeave(e) {
    const basket = e.target.closest('.basket-items');
    if (basket) {
        basket.classList.remove('drag-over');
    }
}

function handleDragEnd(e) {
    dragInProgress = false;
    
    // Remove drag-over class from all baskets
    document.querySelectorAll('.basket-items').forEach(basket => {
        basket.classList.remove('drag-over');
    });
    
    // If drag was not completed (item not dropped), restore it
    if (draggedItem && dragSourceElement) {
        restoreDraggedItem();
    }
    
    draggedItem = null;
    dragSourceElement = null;
}

function restoreDraggedItem() {
    if (!dragSourceElement) return;
    
    // Restore opacity
    dragSourceElement.style.opacity = '1';
    dragSourceElement.style.display = 'block';
    
    // Remove dragging class
    dragSourceElement.classList.remove('dragging');
    
    draggedItem = null;
}

function checkDragDropCompletion() {
    const totalItems = [
        ...gameData.levels[1].dragDropItems.safe,
        ...gameData.levels[1].dragDropItems.risky,
        ...gameData.levels[1].dragDropItems.dangerous
    ].length;
    
    const placedItems = Object.values(dragDropAnswers).reduce((sum, arr) => sum + arr.length, 0);
    
    const submitButton = document.getElementById('dragDropSubmit');
    if (submitButton) {
        submitButton.disabled = placedItems !== totalItems;
    }
}

// Submit drag drop answers
function submitDragDropAnswers() {
    let score = 0;
    let feedback = "<p><strong>Резултат од влечење и спуштање:</strong></p><ul>";
    
    // Check safe items
    gameData.levels[1].dragDropItems.safe.forEach(item => {
        if (dragDropAnswers.safe.includes(item)) {
            score += 20;
            feedback += `<li>✅ ${item} - <strong>+20 поени</strong></li>`;
        } else {
            feedback += `<li>❌ ${item} - <strong>0 поени</strong> (требаше да е во зелена кошничка)</li>`;
        }
    });
    
    // Check risky items
    gameData.levels[1].dragDropItems.risky.forEach(item => {
        if (dragDropAnswers.risky.includes(item)) {
            score += 20;
            feedback += `<li>✅ ${item} - <strong>+20 поени</strong></li>`;
        } else {
            feedback += `<li>❌ ${item} - <strong>0 поени</strong> (требаше да е во портокалова кошничка)</li>`;
        }
    });
    
    // Check dangerous items
    gameData.levels[1].dragDropItems.dangerous.forEach(item => {
        if (dragDropAnswers.dangerous.includes(item)) {
            score += 20;
            feedback += `<li>✅ ${item} - <strong>+20 поени</strong></li>`;
        } else {
            feedback += `<li>❌ ${item} - <strong>0 поени</strong> (требаше да е во црвена кошничка)</li>`;
        }
    });
    
    feedback += "</ul>";
    
    // Store score for drag drop
    scores[2] = score;
    dragDropSubmitted = true;
    
    // Disable submit button
    const submitButton = document.getElementById('dragDropSubmit');
    if (submitButton) {
        submitButton.disabled = true;
    }
    
    // Enable next button
    const nextButton = document.getElementById('dragDropNext');
    if (nextButton) {
        nextButton.disabled = false;
    }
    
    // Show feedback popup
    const maxScore = 100;
    const percentage = Math.round((score / maxScore) * 100);
    
    let emoji, title, colorClass;
    if (percentage >= 80) {
        emoji = "🏆";
        title = "Одлично!";
        colorClass = "popup-grade-100";
    } else if (percentage >= 60) {
        emoji = "👍";
        title = "Добро!";
        colorClass = "popup-grade-50";
    } else {
        emoji = "⚠️";
        title = "Внимавај!";
        colorClass = "popup-grade-0";
    }
    
    showFeedbackPopup(
        score,
        feedback,
        emoji,
        title,
        colorClass,
        `Добиени поени: ${score}/100`
    );
}

// ============ LEVEL 2 REGULAR QUESTIONS ============
function loadLevel2Question(index) {
    chatSoundPlayed = false;
    const level = gameData.levels[1];
    const question = level.questions[index];
    
    // Create question screen HTML
    const questionScreen = document.getElementById('level2Questions');
    questionScreen.innerHTML = `
        <div class="header" style="background-color:#FF9800;background: linear-gradient(135deg, #faa831 0%, #e4921c 100%);">
            <h1>${gameData.levels[1].fullTitle}</h1>
        </div>

        <div class="question-header">
            <div class="question-title">${question.params.title}</div>
            <div class="question-text">${question.params.question}</div>
        </div>
        <div class="answers-container" id="level2AnswersContainer"></div>
        <button id="level2Submit" class="submit-button" ${userAnswers[2][index]?.submitted ? 'disabled' : ''}>
            Потврди одговор
        </button>
        <div class="navigation">
            <button id="level2Prev" class="nav-button" ${index === 0 ? 'disabled' : ''}>
                ← Претходно
            </button>
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" id="level2Progress"></div>
                </div>
                <div class="progress-text" id="level2ProgressText"></div>
            </div>
            <button id="level2Next" class="nav-button" ${userAnswers[2][index]?.submitted ? '' : 'disabled'}>
                Следно →
            </button>
        </div>
    `;
    
    // Load answers
    const answersContainer = document.getElementById('level2AnswersContainer');
    question.params.answers.forEach((answer, i) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer-option';
        
        // Check if this answer was previously selected
        const isSelected = userAnswers[2][index]?.index === i;
        if (isSelected) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `<div class="answer-text">${answer.Option}</div>`;
        
        // If answer was already submitted, disable it
        if (userAnswers[2][index]?.submitted) {
            answerElement.style.pointerEvents = 'none';
            answerElement.style.opacity = '0.7';
        } else {
            answerElement.addEventListener('click', () => selectLevel2Answer(i, index));
        }
        
        answersContainer.appendChild(answerElement);
    });
    
    // Setup event listeners for this question
    setupLevel2QuestionListeners(index);
    
    // Update progress (add 1 because drag drop is question 1)
    updateLevel2Progress(index + 1);
    
    // Show the question screen
    showScreen('level2Questions');
	
	// Scroll to top
    scrollToTop();
}

function setupLevel2QuestionListeners(index) {
    // Submit button
    const submitBtn = document.getElementById('level2Submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => submitLevel2Answer(index));
    }
    
    // Previous button
    const prevBtn = document.getElementById('level2Prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (index > 0) {
                loadLevel2Question(index - 1);
            } else {
                // Go back to drag drop
                showScreen('level2DragDrop');
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('level2Next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (index < gameData.levels[1].questions.length - 1) {
                loadLevel2Question(index + 1);
            } else {
                completeLevel(2);
            }
        });
    }
}

function selectLevel2Answer(answerIndex, questionIndex) {
    // Check if answer has already been submitted for this question
    if (userAnswers[2][questionIndex] !== undefined && 
        userAnswers[2][questionIndex].submitted) {
        return; // Don't allow changes if already submitted
    }
    
    const answerElements = document.querySelectorAll('#level2AnswersContainer .answer-option');
    
    // Remove selection from all answers
    answerElements.forEach(el => el.classList.remove('selected'));
    
    // Add selection to clicked answer
    answerElements[answerIndex].classList.add('selected');
    
    // Store selection
    userAnswers[2][questionIndex] = {
        index: answerIndex,
        submitted: false
    };
    
    // Enable submit button
    const submitBtn = document.getElementById('level2Submit');
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function submitLevel2Answer(questionIndex) {
    if (userAnswers[2][questionIndex] === undefined) return;
    
    const answerIndex = userAnswers[2][questionIndex].index;
    const question = gameData.levels[1].questions[questionIndex];
    const answer = question.params.answers[answerIndex];
    
    // Mark answer as submitted
    userAnswers[2][questionIndex].submitted = true;
    
    // Calculate points (add to existing score from drag drop)
    scores[2] += answer.grade_points;
    
    // Disable all answer options
    const answerElements = document.querySelectorAll('#level2AnswersContainer .answer-option');
    answerElements.forEach(el => {
        el.style.pointerEvents = 'none'; // Disable clicking
        el.style.opacity = '0.7'; // Make them appear disabled
    });
    
    // Show feedback
    showFeedbackPopup(answer.grade_points, answer.chosenFeedback);
    
    // Enable next button
    const nextBtn = document.getElementById('level2Next');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    const submitBtn = document.getElementById('level2Submit');
    if (submitBtn) {
        submitBtn.disabled = true;
    }
}

function updateLevel2Progress(questionNumber) {
    const totalQuestions = gameData.levels[1].questions.length + 1; // +1 for drag drop
    const progress = ((questionNumber + 1) / totalQuestions) * 100;
    const progressFill = document.getElementById('level2Progress');
    const progressText = document.getElementById('level2ProgressText');
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `Прашање ${questionNumber + 1} од ${totalQuestions}`;
    }
}

// ============ LEVEL 3 FUNCTIONS ============
function loadLevel3Question() {
    chatSoundPlayed = false;
    const level = gameData.levels[2];
    const question = level.questions[currentQuestionIndex];
    
    // Create question screen HTML
    const questionScreen = document.getElementById('level3Questions');
    questionScreen.innerHTML = `
        <div class="header" style="background-color:#FF9800;background: linear-gradient(135deg, #0066a1 0%, #56a9d9 100%);">
            <h1>${gameData.levels[2].fullTitle}</h1>
        </div>
        <div class="question-header">
            <div class="question-title">${question.params.title}</div>
            <div class="question-text">${question.params.question}</div>
        </div>
        <div class="answers-container" id="level3AnswersContainer"></div>
        <button id="level3Submit" class="submit-button" ${userAnswers[3][currentQuestionIndex]?.submitted ? 'disabled' : ''}>
            Потврди одговор
        </button>
        <div class="navigation">
            <button id="level3Prev" class="nav-button" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                ← Претходно
            </button>
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" id="level3Progress"></div>
                </div>
                <div class="progress-text" id="level3ProgressText"></div>
            </div>
            <button id="level3Next" class="nav-button" ${userAnswers[3][currentQuestionIndex]?.submitted ? '' : 'disabled'}>
                Следно →
            </button>
        </div>
    `;
    
    // Load answers
    const answersContainer = document.getElementById('level3AnswersContainer');
    question.params.answers.forEach((answer, i) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer-option';
        
        // Check if this answer was previously selected
        const isSelected = userAnswers[3][currentQuestionIndex]?.index === i;
        if (isSelected) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `<div class="answer-text">${answer.Option}</div>`;
        
        // If answer was already submitted, disable it
        if (userAnswers[3][currentQuestionIndex]?.submitted) {
            answerElement.style.pointerEvents = 'none';
            answerElement.style.opacity = '0.7';
        } else {
            answerElement.addEventListener('click', () => selectLevel3Answer(i));
        }
        
        answersContainer.appendChild(answerElement);
    });
    
    // Setup event listeners for this question
    setupLevel3QuestionListeners();
    
    // Update progress
    updateLevel3Progress();
    
    // Show the question screen
    showScreen('level3Questions');
	
	// Scroll to top
    scrollToTop();
}

function setupLevel3QuestionListeners() {
    // Submit button
    const submitBtn = document.getElementById('level3Submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitLevel3Answer);
    }
    
    // Previous button
    const prevBtn = document.getElementById('level3Prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadLevel3Question();
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('level3Next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < gameData.levels[2].questions.length - 1) {
                currentQuestionIndex++;
                loadLevel3Question();
            } else {
                completeLevel(3);
            }
        });
    }
}

function selectLevel3Answer(answerIndex) {
    // Check if answer has already been submitted for this question
    if (userAnswers[3][currentQuestionIndex] !== undefined && 
        userAnswers[3][currentQuestionIndex].submitted) {
        return; // Don't allow changes if already submitted
    }
    
    const answerElements = document.querySelectorAll('#level3AnswersContainer .answer-option');
    
    // Remove selection from all answers
    answerElements.forEach(el => el.classList.remove('selected'));
    
    // Add selection to clicked answer
    answerElements[answerIndex].classList.add('selected');
    
    // Store selection
    userAnswers[3][currentQuestionIndex] = {
        index: answerIndex,
        submitted: false
    };
    
    // Enable submit button
    const submitBtn = document.getElementById('level3Submit');
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function submitLevel3Answer() {
    if (userAnswers[3][currentQuestionIndex] === undefined) return;
    
    const answerIndex = userAnswers[3][currentQuestionIndex].index;
    const question = gameData.levels[2].questions[currentQuestionIndex];
    const answer = question.params.answers[answerIndex];
    
    // Mark answer as submitted
    userAnswers[3][currentQuestionIndex].submitted = true;
    
    // Calculate points
    scores[3] += answer.grade_points;
    
    // Disable all answer options
    const answerElements = document.querySelectorAll('#level3AnswersContainer .answer-option');
    answerElements.forEach(el => {
        el.style.pointerEvents = 'none'; // Disable clicking
        el.style.opacity = '0.7'; // Make them appear disabled
    });
    
    // Show feedback
    showFeedbackPopup(answer.grade_points, answer.chosenFeedback);
    
    // Enable next button
    const nextBtn = document.getElementById('level3Next');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    const submitBtn = document.getElementById('level3Submit');
    if (submitBtn) {
        submitBtn.disabled = true;
    }
}

function updateLevel3Progress() {
    const progress = ((currentQuestionIndex + 1) / gameData.levels[2].questions.length) * 100;
    const progressFill = document.getElementById('level3Progress');
    const progressText = document.getElementById('level3ProgressText');
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `Прашање ${currentQuestionIndex + 1} од ${gameData.levels[2].questions.length}`;
    }
}

// ============ LEVEL 4 FUNCTIONS ============
function loadLevel4Question() {
    chatSoundPlayed = false;
    const level = gameData.levels[3];
    const question = level.questions[currentQuestionIndex];
    
    // Create question screen HTML
    const questionScreen = document.getElementById('level4Questions');
    questionScreen.innerHTML = `
        <div class="header" style="background-color: #d93234; background: linear-gradient(135deg, #d93234 0%, #fb7b7d 100%);">
            <h1>${gameData.levels[3].fullTitle}</h1>
        </div>
        <div class="question-header">
            <div class="question-title">${question.params.title}</div>
            <div class="question-text">${question.params.question}</div>
        </div>
        <div class="answers-container" id="level4AnswersContainer"></div>
        <button id="level4Submit" class="submit-button" ${userAnswers[4]?.[currentQuestionIndex]?.submitted ? 'disabled' : ''}>
            Потврди одговор
        </button>
        <div class="navigation">
            <button id="level4Prev" class="nav-button" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                ← Претходно
            </button>
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" id="level4Progress"></div>
                </div>
                <div class="progress-text" id="level4ProgressText"></div>
            </div>
            <button id="level4Next" class="nav-button" ${userAnswers[4]?.[currentQuestionIndex]?.submitted ? '' : 'disabled'}>
                Следно →
            </button>
        </div>
    `;
    
    // Load answers
    const answersContainer = document.getElementById('level4AnswersContainer');
    question.params.answers.forEach((answer, i) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer-option';
        
        // Check if this answer was previously selected
        const isSelected = userAnswers[4]?.[currentQuestionIndex]?.index === i;
        if (isSelected) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `<div class="answer-text">${answer.Option}</div>`;
        
        // If answer was already submitted, disable it
        if (userAnswers[4]?.[currentQuestionIndex]?.submitted) {
            answerElement.style.pointerEvents = 'none';
            answerElement.style.opacity = '0.7';
        } else {
            answerElement.addEventListener('click', () => selectLevel4Answer(i));
        }
        
        answersContainer.appendChild(answerElement);
    });
    
    // Setup event listeners for this question
    setupLevel4QuestionListeners();
    
    // Update progress
    updateLevel4Progress();
    
    // Show the question screen
    showScreen('level4Questions');
	
	// Scroll to top
    scrollToTop();
}

function setupLevel4QuestionListeners() {
    // Submit button
    const submitBtn = document.getElementById('level4Submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitLevel4Answer);
    }
    
    // Previous button
    const prevBtn = document.getElementById('level4Prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadLevel4Question();
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('level4Next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < gameData.levels[3].questions.length - 1) {
                currentQuestionIndex++;
                loadLevel4Question();
            } else {
                completeLevel(4);
            }
        });
    }
}

function selectLevel4Answer(answerIndex) {
    // Initialize userAnswers for level 4 if not exists
    if (!userAnswers[4]) {
        userAnswers[4] = {};
    }
    
    // Check if answer has already been submitted for this question
    if (userAnswers[4][currentQuestionIndex] !== undefined && 
        userAnswers[4][currentQuestionIndex].submitted) {
        return; // Don't allow changes if already submitted
    }
    
    const answerElements = document.querySelectorAll('#level4AnswersContainer .answer-option');
    
    // Remove selection from all answers
    answerElements.forEach(el => el.classList.remove('selected'));
    
    // Add selection to clicked answer
    answerElements[answerIndex].classList.add('selected');
    
    // Store selection
    userAnswers[4][currentQuestionIndex] = {
        index: answerIndex,
        submitted: false
    };
    
    // Enable submit button
    const submitBtn = document.getElementById('level4Submit');
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function submitLevel4Answer() {
    if (!userAnswers[4] || userAnswers[4][currentQuestionIndex] === undefined) return;
    
    const answerIndex = userAnswers[4][currentQuestionIndex].index;
    const question = gameData.levels[3].questions[currentQuestionIndex];
    const answer = question.params.answers[answerIndex];
    
    // Mark answer as submitted
    userAnswers[4][currentQuestionIndex].submitted = true;
    
    // Calculate points
    if (!scores[4]) scores[4] = 0;
    scores[4] += answer.grade_points;
    
    // Disable all answer options
    const answerElements = document.querySelectorAll('#level4AnswersContainer .answer-option');
    answerElements.forEach(el => {
        el.style.pointerEvents = 'none'; // Disable clicking
        el.style.opacity = '0.7'; // Make them appear disabled
    });
    
    // Show feedback
    showFeedbackPopup(answer.grade_points, answer.chosenFeedback);
    
    // Enable next button
    const nextBtn = document.getElementById('level4Next');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
    
    const submitBtn = document.getElementById('level4Submit');
    if (submitBtn) {
        submitBtn.disabled = true;
    }
}

function updateLevel4Progress() {
    const progress = ((currentQuestionIndex + 1) / gameData.levels[3].questions.length) * 100;
    const progressFill = document.getElementById('level4Progress');
    const progressText = document.getElementById('level4ProgressText');
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `Прашање ${currentQuestionIndex + 1} од ${gameData.levels[3].questions.length}`;
    }
}

// ============ COMMON FUNCTIONS ============
function showScreen(screenId) {
    // Hide all screens
    hideAllScreens();
    
    // Show requested screen
    const screenElement = document.getElementById(screenId);
    if (screenElement) {
        screenElement.classList.add('active');
    }
}

function showFeedbackPopup(points, feedback, emoji = '', title = '', colorClass = '', pointsText = '') {
    // Set default values based on points
    if (!emoji) {
        if (points === 100) {
            emoji = "🏆";
            title = "Одлично!";
            colorClass = "popup-grade-100";
        } else if (points === 50) {
            emoji = "👍";
            title = "Добро!";
            colorClass = "popup-grade-50";
        } else {
            emoji = "⚠️";
            title = "Внимавај!";
            colorClass = "popup-grade-0";
        }
    }
    
    if (!pointsText) {
        pointsText = `Добиени поени: ${points}/100`;
    }
    
    // Set popup content
    document.getElementById('popupEmoji').textContent = emoji;
    document.getElementById('popupTitle').textContent = title;
    document.getElementById('popupFeedback').innerHTML = feedback;
    document.getElementById('popupPoints').textContent = pointsText;
    
    // Set popup color theme
    document.getElementById('popupContent').className = "popup-content " + colorClass;

    // Play sound based on feedback type
    playFeedbackSound(feedback, emoji);
    
    // Show popup
    document.getElementById('feedbackPopup').style.display = "flex";
}

function completeLevel(level) {
    const levelScore = scores[level];
    const maxScore = gameData.levels[level-1].maxScore;
    const percentage = Math.round((levelScore / maxScore) * 100);
    
    // Update score display
    const scoreElement = document.getElementById(`level${level}Score`);
    const percentageElement = document.getElementById(`level${level}Percentage`);
    
    if (scoreElement) {
        scoreElement.textContent = `${levelScore}/${maxScore}`;
        scoreElement.className = 'level-score-display';
        if (percentage >= 80) scoreElement.classList.add('score-excellent');
        else if (percentage >= 60) scoreElement.classList.add('score-good');
        else if (percentage >= 40) scoreElement.classList.add('score-average');
        else scoreElement.classList.add('score-poor');
    }
    
    if (percentageElement) {
        percentageElement.textContent = `${percentage}%`;
    }
    
    // Show completion screen first
    showScreen(`level${level}Complete`);
	// Scroll to top
    scrollToTop();
    
    // IMPORTANT: Update level tabs to unlock next level
    updateLevelTabs();
    
    // For level 4, immediately show final results
    if (level === 4) {
        // Small delay to ensure UI updates
        setTimeout(() => {
            showFinalResults();
        }, 6000);
    }
}

function showFinalResults() {
    const totalScore = scores[1] + scores[2] + scores[3] + (scores[4] || 0);
    const maxScore = gameData.levels[0].maxScore + gameData.levels[1].maxScore + 
                     gameData.levels[2].maxScore + gameData.levels[3].maxScore;
    const percentage = Math.round((totalScore / maxScore) * 100);
    
    // Update score display
    document.getElementById('finalTotalScore').textContent = `${totalScore}/${maxScore}`;
    document.getElementById('finalTotalPercentage').textContent = `${percentage}%`;
    
    // Add color class
    const scoreElement = document.getElementById('finalTotalScore');
    scoreElement.className = 'final-score-display';
    if (percentage >= 80) scoreElement.classList.add('score-excellent');
    else if (percentage >= 60) scoreElement.classList.add('score-good');
    else if (percentage >= 40) scoreElement.classList.add('score-average');
    else scoreElement.classList.add('score-poor');
    
    // Update message
    let message = '';
    if (percentage >= 80) {
        message = '🏆 ИСКЛУЧИТЕЛНО! Се однесуваш како вистински дигитален херој!';
    } else if (percentage >= 60) {
        message = '👍 ДОБРО! Имаш солидни вештини, но уште имаш што да научиш.';
    } else if (percentage >= 40) {
        message = '💡 СРЕДНО. Интернет безбедноста е важна - вреди да се образоваш повеќе.';
    } else {
        message = '⚠️ ВНИМАВАЈ! Треба да научиш повеќе за интернет безбедноста.';
    }
    document.getElementById('finalMessage').textContent = message;
    
    showScreen('finalResults');
	
	// Scroll to top
    scrollToTop();
}

function restartGame() {
    // Reset game state
    currentLevel = 1;
    currentQuestionIndex = 0;
    currentSlideIndex = 0;
    userAnswers = {1: {}, 2: {}, 3: {}, 4: {}};
    scores = {1: 0, 2: 0, 3: 0, 4: 0};
    dragDropAnswers = {safe: [], risky: [], dangerous: []};
    dragDropSubmitted = false;
    congratulationsShown = false;
    
    // Reset UI
    document.querySelectorAll('.level-tab').forEach((tab, index) => {
        tab.classList.remove('completed');
        if (index > 0) {
            tab.classList.add('locked');
        }
    });
    
    // Reset educational slides for all levels
    const level1Image = document.getElementById('level1Slide1Image');
    const level2Image = document.getElementById('level2Slide1Image');
    const level3Image = document.getElementById('level3Slide1Image');
    const level4Image = document.getElementById('level4Slide1Image');
    
    if (level1Image) {
        level1Image.innerHTML = 'Додади слика овде';
        level1Image.className = 'educational-image-placeholder';
    }
    if (level2Image) {
        level2Image.innerHTML = 'Додади слика овде';
        level2Image.className = 'educational-image-placeholder';
    }
    if (level3Image) {
        level3Image.innerHTML = 'Додади слика овде';
        level3Image.className = 'educational-image-placeholder';
    }
    if (level4Image) {
        level4Image.innerHTML = 'Додади слика овде';
        level4Image.className = 'educational-image-placeholder';
    }
    
    // Show title slide again
    document.querySelectorAll('.level-intro-screen, .question-screen, .level-complete-screen, .final-results-screen, .educational-slide, #introSlides')
        .forEach(screen => screen.classList.remove('active'));
    
    document.getElementById('titleSlideContainer').classList.add('active');
    document.getElementById('titleSlide').classList.add('active');
    
    // Show congratulations popup after 3 seconds
    setTimeout(() => {
        showCongratulationsPopup(0);
    }, 3000);
}

// Hide/show mobile logos based on screen size
function handleMobileLayout() {
    const mobileLogos = document.querySelector('.mobile-logos');
    const desktopLeftLogo = document.querySelector('.logo-left');
    const desktopRightLogo = document.querySelector('.logo-right');
    
    if (window.innerWidth <= 768) {
        mobileLogos.style.display = 'flex';
        desktopLeftLogo.style.display = 'none';
        desktopRightLogo.style.display = 'none';
    } else {
        mobileLogos.style.display = 'none';
        desktopLeftLogo.style.display = 'flex';
        desktopRightLogo.style.display = 'flex';
    }
}

// Initial call
handleMobileLayout();

// Listen for window resize
window.addEventListener('resize', handleMobileLayout);

// -----------------------------------------------
function playFeedbackSound(feedback, emoji = '') {
    let soundId;
    
    if (feedback.includes("Најдобар одговор") || feedback.includes("🏆")) {
        soundId = "excellentAnswerSound";
    } else if (feedback.includes("Добар одговор") || feedback.includes("Добар почеток")) {
        soundId = "goodAnswerSound";
    } else if (feedback.includes("Ризичен одговор") || feedback.includes("Лош одговор") || feedback.includes("Опасен одговор")) {
        soundId = "badAnswerSound";
    } else {
        // Default fallback based on points if no text match
        const popupTitle = document.getElementById('popupTitle').textContent;
        if (popupTitle.includes("Одлично") || emoji.includes("🏆")) {
            soundId = "excellentAnswerSound";
        } else if (popupTitle.includes("Добро") || emoji.includes("👍")) {
            soundId = "goodAnswerSound";
        } else {
            soundId = "badAnswerSound";
        }
    }
    
    if (soundId) {
        const sound = document.getElementById(soundId);
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => {
                console.log("Audio play failed:", e);
            });
        }
    }
}

function playMessageSound() {
    const sound = document.getElementById('messageSound');
    if (sound) {
        console.log("Playing sound for chat message");
        sound.currentTime = 0;
        sound.play().catch(e => {
            console.log("Audio play failed:", e);
        });
    } else {
        console.log("No sound element found with id 'messageSound'");
    }
}

// Function to initialize chat with sounds
function initializeChatWithSound() {
    const chatContainer = document.querySelector('.chat-container');
    if (!chatContainer || chatSoundPlayed) return;
    
    const rows = chatContainer.querySelectorAll('.msg-row');
    if (rows.length === 0) return;
    
    // Reset all rows to hidden initially
    rows.forEach(row => {
        row.style.opacity = '0';
        row.style.display = 'flex';
    });
    
    // Set flag to prevent multiple plays
    chatSoundPlayed = true;
    
    // Animate each row with sound
    rows.forEach((row, index) => {
        const delay = index * 1000; // 2 seconds between messages
        
        setTimeout(() => {
            // Play sound for each message
            playMessageSound();
            
            // Show the message
            row.style.opacity = '1';
            row.style.transform = 'translateY(0)';
            row.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        }, delay);
    });
}

// -----------------------------------------------

window.addEventListener('click', () => {
  const sound = document.getElementById('msg-sound');
  const rows = document.querySelectorAll('.msg-row');
  
  // Only run once
  if (window.chatStarted) return;
  window.chatStarted = true;

  rows.forEach((row, index) => {
    const delay = index * 2200; // Matches human reading speed
    
    setTimeout(() => {
      row.style.display = 'flex';
      // Interaction has happened, so sound is now allowed
      sound.currentTime = 0;
      sound.play().catch(e => console.log("Audio blocked until next click"));
    }, delay);
  });
}, { once: true }); // Automatically removes listener after first click

// A function to show congratulations popup
function showCongratulationsPopup(level) {
    const overlay = document.getElementById('congratulationsOverlay');
    const popup = document.getElementById('congratulations');
    
    let html = '';
    
    if (level === 0) {
        // Initial popup
        html = `
            <h2><i class="fas fa-trophy trophy"></i> Дигитален херој!</h2>
            <p>Поминете ги сите нивоа за да станете дигитален херој</p>
            <p>АЈДЕ ДА ПОЧНЕМЕ СО ДИГИТАЛНИТЕ ПРЕДИЗВИЦИ</p>
            <button class="start-btn" id="startChallengesBtn">Започни!</button>
        `;
    } else if (level >= 1 && level <= 4) {
        const levelTitles = [
            "Безбедна комуникација",
            "Чувај ги личните информации", 
            "Мојот дигитален отпечаток",
            "Етичка дигитална одлука"
        ];
        
        if (level < 4) {
            html = `
                <h2><i class="fas fa-trophy trophy"></i> Дигитален херој!</h2>
                <p><i class="fas fa-star"></i> Честитки! Вие го Поминавте Ниво ${level}: ${levelTitles[level-1]}</p>
                <p>ПРОДОЛЖИ СО ДИГИТАЛНИТЕ ПРЕДИЗВИЦИ НА НИВО ${level+1}</p>
                <button class="start-btn" id="continueChallengesBtn">Продолжи со предизвиците!</button>
            `;
        } else {
            html = `
                <h2><i class="fas fa-trophy trophy"></i> Дигитален херој!</h2>
                <p><i class="fas fa-star"></i>Честитки! Вие ги поминавте сите дигитални предизвици и сега сте вистински дигитален херој!</p>
                <button class="start-btn" id="restartChallengesBtn">Почнете отпочеток</button>
            `;
        }
    }
    
    popup.innerHTML = html;
    overlay.style.display = 'flex';
    
    // Setup button event listeners immediately
    const startBtn = document.getElementById('startChallengesBtn');
    const continueBtn = document.getElementById('continueChallengesBtn');
    const restartBtn = document.getElementById('restartChallengesBtn');
    
    if (startBtn) {
        // Remove any existing listeners first
        const newStartBtn = startBtn.cloneNode(true);
        startBtn.parentNode.replaceChild(newStartBtn, startBtn);
        
        newStartBtn.addEventListener('click', () => {
            overlay.style.display = 'none';
            // Show Level 1 intro slides
            showIntroSlides();
        });
    }
    
    if (continueBtn) {
        // Remove any existing listeners first
        const newContinueBtn = continueBtn.cloneNode(true);
        continueBtn.parentNode.replaceChild(newContinueBtn, continueBtn);
        
        newContinueBtn.addEventListener('click', () => {
            overlay.style.display = 'none';
            if (level < 4) {
                // Show the next level intro directly
                const nextLevel = level + 1;
                hideAllScreens();
                const nextLevelIntro = document.getElementById(`level${nextLevel}Intro`);
                if (nextLevelIntro) {
                    nextLevelIntro.classList.add('active');
                    currentLevel = nextLevel;
                    updateLevelTabs();
                }
            }
        });
    }
    
    if (restartBtn) {
        // Remove any existing listeners first
        const newRestartBtn = restartBtn.cloneNode(true);
        restartBtn.parentNode.replaceChild(newRestartBtn, restartBtn);
        
        newRestartBtn.addEventListener('click', () => {
            overlay.style.display = 'none';
            restartGame();
        });
    }
}

window.addEventListener('resize', function() {
    // Get current intro slide index
    const currentIntroSlideIndex = getCurrentIntroSlideIndex();
    if (currentIntroSlideIndex >= 0) {
        loadIntroSlide(currentIntroSlideIndex);
    }
});

function getCurrentIntroSlideIndex() {
    const counterElement = document.getElementById('introSlideCounter');
    if (!counterElement) return -1;
    
    const counterText = counterElement.textContent;
    const match = counterText.match(/Слајд (\d+) од \d+/);
    if (match && match[1]) {
        return parseInt(match[1]) - 1;
    }
    return -1;
}