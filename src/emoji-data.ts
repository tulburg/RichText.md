// Built-in emoji for the ":" suggestions: the emoji, its shortcode (GitHub and Slack style), then
// other names and search words. Pass your own list in the editor's `emoji.list` option to replace it.

const DATA = `
😀 grinning smile happy
😃 smiley happy joy
😄 smile happy joy laugh
😁 grin happy
😆 laughing satisfied laugh
😅 sweat_smile hot relief
🤣 rofl lol laughing
😂 joy tears lol laughing
🙂 slightly_smiling_face smile
🙃 upside_down_face silly
😉 wink flirt
😊 blush proud happy
😇 innocent angel halo
🥰 smiling_face_with_three_hearts love crush
😍 heart_eyes love crush
🤩 star_struck eyes wow
😘 kissing_heart kiss flirt
😗 kissing kiss
😚 kissing_closed_eyes kiss
😙 kissing_smiling_eyes kiss
😋 yum tasty goofy
😛 stuck_out_tongue tongue
😜 stuck_out_tongue_winking_eye prank silly
🤪 zany_face crazy goofy
😝 stuck_out_tongue_closed_eyes prank
🤑 money_mouth_face rich
🤗 hugs hug
🤭 hand_over_mouth quiet oops
🤫 shushing_face silence quiet
🤔 thinking hmm think
🤐 zipper_mouth_face silence
🤨 raised_eyebrow suspicious
😐 neutral_face meh
😑 expressionless blank
😶 no_mouth mute silence
😏 smirk smug
😒 unamused meh
🙄 roll_eyes eyeroll
😬 grimacing awkward
🤥 lying_face liar
😌 relieved calm
😔 pensive sad
😪 sleepy tired
🤤 drooling_face
😴 sleeping zzz
😷 mask sick
🤒 face_with_thermometer sick
🤕 face_with_head_bandage hurt
🤢 nauseated_face sick
🤮 vomiting_face sick
🤧 sneezing_face sick
🥵 hot_face heat sweating
🥶 cold_face freezing
🥴 woozy_face dizzy
😵 dizzy_face
🤯 exploding_head mind_blown shocked
🤠 cowboy_hat_face
🥳 partying_face party celebration
😎 sunglasses cool
🤓 nerd_face geek
🧐 monocle_face
😕 confused
😟 worried nervous
🙁 slightly_frowning_face sad
☹️ frowning_face sad
😮 open_mouth surprise wow
😯 hushed silence
😲 astonished amazed
😳 flushed embarrassed
🥺 pleading_face puppy_eyes
😦 frowning
😧 anguished stunned
😨 fearful scared
😰 cold_sweat nervous
😥 disappointed_relieved phew
😢 cry sad tear
😭 sob sad cry bawling
😱 scream horror shocked
😖 confounded
😣 persevere struggling
😞 disappointed sad
😓 sweat
😩 weary tired
😫 tired_face upset
🥱 yawning_face bored tired
😤 triumph smug
😡 rage angry
😠 angry mad annoyed
🤬 cursing_face swearing
😈 smiling_imp devil evil
👿 imp angry devil
💀 skull dead danger
☠️ skull_and_crossbones danger pirate
💩 poop hankey crap
🤡 clown_face
👹 japanese_ogre monster
👻 ghost halloween
👽 alien ufo
👾 space_invader game retro
🤖 robot bot
😺 smiley_cat
😸 smile_cat
😹 joy_cat
😻 heart_eyes_cat
😼 smirk_cat
😽 kissing_cat
🙀 scream_cat
😿 crying_cat_face
😾 pouting_cat
🙈 see_no_evil monkey blind ignore
🙉 hear_no_evil monkey deaf
🙊 speak_no_evil monkey mute
💋 kiss lips
💌 love_letter email envelope
💘 cupid love heart
💝 gift_heart chocolates
💖 sparkling_heart
💗 heartpulse
💓 heartbeat
💞 revolving_hearts
💕 two_hearts
💟 heart_decoration
❣️ heavy_heart_exclamation
💔 broken_heart
❤️ heart love red_heart
🧡 orange_heart
💛 yellow_heart
💚 green_heart
💙 blue_heart
💜 purple_heart
🤎 brown_heart
🖤 black_heart
🤍 white_heart
💯 100 score perfect hundred
💢 anger angry
💥 boom collision explode
💫 dizzy star
💦 sweat_drops water workout
💨 dash wind blow fast
💬 speech_balloon comment chat
💭 thought_balloon thinking
💤 zzz sleeping
👋 wave hello goodbye bye
🤚 raised_back_of_hand
🖐️ raised_hand_with_fingers_splayed
✋ hand raised_hand highfive stop
🖖 vulcan_salute prosper spock
👌 ok_hand ok perfect
🤌 pinched_fingers
🤏 pinching_hand small tiny
✌️ v victory peace
🤞 crossed_fingers luck hopeful
🤟 love_you_gesture
🤘 metal horns rock
🤙 call_me_hand
👈 point_left
👉 point_right
👆 point_up_2
🖕 middle_finger fu
👇 point_down
☝️ point_up
👍 +1 thumbsup yes approve like
👎 -1 thumbsdown no dislike
✊ fist raised_fist power
👊 punch facepunch fist_oncoming attack
🤛 fist_left
🤜 fist_right
👏 clap applause praise bravo
🙌 raised_hands hooray praise
👐 open_hands
🤲 palms_up_together
🤝 handshake deal agreement
🙏 pray please hope thanks
✍️ writing_hand
💅 nail_care beauty manicure
🤳 selfie
💪 muscle flex strong bicep
🧠 brain smart think
👀 eyes look see watching
👁️ eye
👅 tongue taste
👄 lips mouth
👶 baby child
🧒 child kid
👦 boy child
👧 girl child
🧑 adult person
👨 man
👩 woman
🧓 older_adult
👴 older_man
👵 older_woman
🙍 frowning_person
🙎 pouting_face
🙅 no_good nope
🙆 ok_person
💁 tipping_hand_person information
🙋 raising_hand question
🙇 bow sorry
🤦 facepalm
🤷 shrug whatever dunno
🧑‍💻 technologist developer coder programmer
👨‍💻 man_technologist developer
👩‍💻 woman_technologist developer
🧑‍🎨 artist painter designer
🧑‍🚀 astronaut space
🧑‍🍳 cook chef
🧑‍🏫 teacher professor
🧑‍🔬 scientist research
🕵️ detective sleuth
👷 construction_worker
💂 guard
🥷 ninja stealth
🤴 prince
👸 princess
🦸 superhero hero
🦹 supervillain villain
🧙 mage wizard
🧚 fairy
🧛 vampire
🧜 merperson
🧝 elf
🧞 genie
🧟 zombie
🚶 walking walk
🏃 runner running run
💃 dancer dancing
🕺 man_dancing dance
👯 dancers bunny
🧘 lotus_position meditation yoga
🛀 bath shower
👪 family
🗣️ speaking_head
👤 bust_in_silhouette user
👥 busts_in_silhouette users group
🫂 people_hugging hug
👣 footprints feet
🐶 dog puppy pet
🐱 cat kitten pet
🐭 mouse
🐹 hamster pet
🐰 rabbit bunny
🦊 fox_face fox
🐻 bear
🐼 panda_face panda
🐨 koala
🐯 tiger
🦁 lion king
🐮 cow
🐷 pig
🐸 frog
🐵 monkey_face
🐒 monkey
🐔 chicken
🐧 penguin
🐦 bird
🐤 baby_chick
🦆 duck
🦅 eagle
🦉 owl wise
🦇 bat
🐺 wolf
🐗 boar
🐴 horse
🦄 unicorn
🐝 bee honeybee
🐛 bug insect
🦋 butterfly
🐌 snail slow
🐞 lady_beetle ladybug
🐜 ant
🕷️ spider
🐢 turtle slow
🐍 snake python
🦎 lizard
🦖 t-rex dinosaur
🦕 sauropod dinosaur
🐙 octopus
🦑 squid
🦀 crab
🐠 tropical_fish
🐟 fish
🐬 dolphin
🐳 whale
🦈 shark
🐊 crocodile
🐘 elephant
🦒 giraffe
🐪 camel
🐑 sheep
🐐 goat
🐿️ chipmunk squirrel
🦔 hedgehog
🐾 paw_prints feet
🐉 dragon
🌵 cactus
🎄 christmas_tree
🌲 evergreen_tree
🌳 deciduous_tree tree
🌴 palm_tree
🌱 seedling plant sprout growth
🌿 herb
☘️ shamrock
🍀 four_leaf_clover luck
🍁 maple_leaf canada fall
🍂 fallen_leaf autumn
🍃 leaves
🌷 tulip flower
🌹 rose flower
🌺 hibiscus flower
🌸 cherry_blossom flower spring
🌼 blossom flower
🌻 sunflower
💐 bouquet flowers
🍄 mushroom
🌎 earth_americas globe world
🌍 earth_africa globe world
🌏 earth_asia globe world
🌐 globe_with_meridians world web internet
🌕 full_moon
🌙 crescent_moon night
🌚 new_moon_with_face
🌝 full_moon_with_face
🌞 sun_with_face
⭐ star
🌟 star2 glow
✨ sparkles shiny new magic
⚡ zap lightning thunder fast
🔥 fire flame hot lit
☀️ sunny sun weather
🌤️ sun_behind_small_cloud
⛅ partly_sunny weather
☁️ cloud weather
🌧️ cloud_with_rain weather
⛈️ cloud_with_lightning_and_rain storm
❄️ snowflake winter cold
☃️ snowman_with_snow winter
⛄ snowman winter
🌈 rainbow
☔ umbrella rain
💧 droplet water
🌊 ocean wave sea
🌪️ tornado
🍏 green_apple fruit
🍎 apple fruit
🍐 pear
🍊 tangerine orange
🍋 lemon
🍌 banana
🍉 watermelon
🍇 grapes
🍓 strawberry
🫐 blueberries
🍒 cherries
🍑 peach
🥭 mango
🍍 pineapple
🥥 coconut
🥝 kiwi_fruit
🍅 tomato
🥑 avocado
🍆 eggplant aubergine
🥔 potato
🥕 carrot
🌽 corn
🌶️ hot_pepper spicy
🥦 broccoli
🧄 garlic
🧅 onion
🥐 croissant
🍞 bread toast
🥖 baguette_bread
🧀 cheese
🥚 egg
🍳 fried_egg cooking breakfast
🥞 pancakes breakfast
🧇 waffle
🥓 bacon
🍗 poultry_leg chicken
🍖 meat_on_bone
🌭 hotdog
🍔 hamburger burger
🍟 fries
🍕 pizza
🥪 sandwich
🌮 taco
🌯 burrito
🥗 green_salad salad healthy
🍝 spaghetti pasta
🍜 ramen noodle
🍲 stew
🍛 curry
🍣 sushi
🍱 bento
🥟 dumpling
🍤 fried_shrimp tempura
🍚 rice
🍦 icecream
🍩 doughnut donut
🍪 cookie
🎂 birthday cake party
🍰 cake dessert
🧁 cupcake
🍫 chocolate_bar
🍬 candy sweet
🍭 lollipop
🍯 honey_pot
🍼 baby_bottle milk
☕ coffee cafe espresso
🍵 tea green_tea
🧃 beverage_box juice
🥤 cup_with_straw soda
🍺 beer drink
🍻 beers cheers
🥂 clinking_glasses cheers celebration
🍷 wine_glass wine
🥃 tumbler_glass whisky
🍸 cocktail drink
🍹 tropical_drink
🍾 champagne bottle celebration
🍴 fork_and_knife cutlery eat
🥄 spoon
⚽ soccer football sports
🏀 basketball sports
🏈 football sports
⚾ baseball sports
🎾 tennis sports
🏐 volleyball
🏉 rugby_football
🎱 8ball pool billiards
🏓 ping_pong
🏸 badminton
🥅 goal_net
⛳ golf
🏹 bow_and_arrow archery
🎣 fishing_pole_and_fish
🥊 boxing_glove
🥋 martial_arts_uniform
⛸️ ice_skate
🎿 ski
🏂 snowboarder
🏋️ weight_lifting gym
🚴 bicyclist cycling
🏆 trophy award winner
🥇 1st_place_medal gold
🥈 2nd_place_medal silver
🥉 3rd_place_medal bronze
🏅 medal_sports
🎖️ medal_military
🎗️ reminder_ribbon
🎫 ticket
🎟️ tickets
🎪 circus_tent
🎭 performing_arts theater drama
🎨 art painting design palette
🎬 clapper film movie
🎤 microphone sing karaoke
🎧 headphones music earphones
🎼 musical_score
🎹 musical_keyboard piano
🥁 drum
🎷 saxophone
🎺 trumpet
🎸 guitar rock
🎻 violin
🎲 game_die dice gambling
♟️ chess_pawn
🎯 dart target bullseye goal
🎳 bowling
🎮 video_game game controller
🕹️ joystick game
🧩 jigsaw puzzle
🚗 car red_car automobile
🚕 taxi
🚙 blue_car suv
🚌 bus
🏎️ racing_car
🚓 police_car
🚑 ambulance
🚒 fire_engine
🚚 truck delivery
🚜 tractor
🛵 motor_scooter
🏍️ motorcycle
🚲 bike bicycle
🛴 kick_scooter
🚨 rotating_light alarm siren emergency
🚥 traffic_light
🚧 construction wip work_in_progress
⚓ anchor ship
⛵ boat sailboat
🚤 speedboat ship
🚢 ship
✈️ airplane flight travel
🛫 flight_departure
🛬 flight_arrival
🚁 helicopter
🚀 rocket ship launch deploy
🛸 flying_saucer ufo
🚂 steam_locomotive train
🚆 train2 train
🚇 metro subway
🗺️ world_map map travel
🧭 compass navigation
🏔️ mountain_snow
⛰️ mountain
🌋 volcano
🏕️ camping
🏖️ beach_umbrella beach
🏝️ desert_island
🏠 house home
🏡 house_with_garden home
🏢 office building work
🏥 hospital
🏦 bank
🏨 hotel
🏪 convenience_store
🏫 school
🏭 factory
🏰 european_castle castle
🗼 tokyo_tower
🗽 statue_of_liberty
⛪ church
🌃 night_with_stars
🌆 city_sunset
🌇 city_sunrise
🌉 bridge_at_night
🎡 ferris_wheel
🎢 roller_coaster
⌚ watch time
📱 iphone phone mobile smartphone
📲 calling phone
💻 computer laptop desktop
⌨️ keyboard typing
🖥️ desktop_computer monitor
🖨️ printer
🖱️ computer_mouse
💽 minidisc
💾 floppy_disk save
💿 cd disc
📀 dvd
🧮 abacus
🎥 movie_camera film
📷 camera photo
📸 camera_flash photo
📹 video_camera
📺 tv television
📻 radio
🎙️ studio_microphone podcast
⏱️ stopwatch timer
⏰ alarm_clock morning
⏳ hourglass_flowing_sand time waiting
⌛ hourglass time
📡 satellite signal
🔋 battery power
🔌 electric_plug power
💡 bulb idea light
🔦 flashlight
🕯️ candle
🧯 fire_extinguisher
💸 money_with_wings expensive
💵 dollar money cash
💶 euro money
💷 pound money
💴 yen money
💰 moneybag money rich
💳 credit_card payment
💎 gem diamond jewel
⚖️ balance_scale law justice
🧰 toolbox
🔧 wrench tool fix
🔨 hammer tool build
⚒️ hammer_and_pick
🛠️ hammer_and_wrench tools build
⛏️ pick
🔩 nut_and_bolt
⚙️ gear settings cog
🧱 bricks wall
⛓️ chains
🧲 magnet attract
🔫 gun pistol water_gun
💣 bomb boom
🔪 hocho knife cut
🗡️ dagger
⚔️ crossed_swords battle
🛡️ shield security protect
🔮 crystal_ball fortune
🧿 nazar_amulet
💈 barber
⚗️ alembic chemistry
🔭 telescope astronomy
🔬 microscope science lab
🩹 adhesive_bandage fix bandage
🩺 stethoscope doctor health
💊 pill medicine drug
💉 syringe vaccine
🧬 dna gene biology
🦠 microbe virus germ
🧪 test_tube experiment test lab
🌡️ thermometer temperature
🧹 broom cleaning sweep
🧺 basket laundry
🧻 roll_of_paper toilet
🚽 toilet
🚿 shower bath
🛁 bathtub bath
🧼 soap clean
🧽 sponge clean
🔑 key password lock
🗝️ old_key
🚪 door
🛋️ couch_and_lamp sofa
🛏️ bed sleep
🧸 teddy_bear toy
🖼️ framed_picture art
🛍️ shopping bags
🛒 shopping_cart cart
🎁 gift present birthday
🎈 balloon party birthday
🎏 flags
🎀 ribbon
🎊 confetti_ball party
🎉 tada party celebration hooray
🎎 dolls
🏮 izakaya_lantern lantern
🎐 wind_chime
✉️ envelope email letter
📩 envelope_with_arrow email
📨 incoming_envelope email
📧 email e-mail mail
📥 inbox_tray inbox
📤 outbox_tray outbox
📦 package box delivery shipping
🏷️ label tag
📪 mailbox_closed
📫 mailbox
📬 mailbox_with_mail
📭 mailbox_with_no_mail
📮 postbox
📜 scroll document
📃 page_with_curl document
📄 page_facing_up document file
📑 bookmark_tabs
📊 bar_chart stats chart graph
📈 chart_with_upwards_trend graph growth up
📉 chart_with_downwards_trend graph down decline
🗒️ spiral_notepad
🗓️ spiral_calendar
📆 calendar schedule
📅 date calendar schedule
🗑️ wastebasket trash delete bin
📇 card_index
🗃️ card_file_box
🗳️ ballot_box vote
🗄️ file_cabinet
📋 clipboard copy paste
📁 file_folder folder directory
📂 open_file_folder folder
🗂️ card_index_dividers
🗞️ newspaper_roll
📰 newspaper news press
📓 notebook notes
📔 notebook_with_decorative_cover
📒 ledger
📕 closed_book book
📗 green_book book
📘 blue_book book
📙 orange_book book
📚 books library read study
📖 book open_book read docs
🔖 bookmark
🔗 link url chain
📎 paperclip attachment
🖇️ paperclips
📐 triangular_ruler
📏 straight_ruler
📌 pushpin pin location
📍 round_pushpin pin location
✂️ scissors cut
🖊️ pen
🖋️ fountain_pen
✒️ black_nib
🖌️ paintbrush
🖍️ crayon
📝 memo pencil note write docs
✏️ pencil2 pencil edit
🔍 mag search zoom find
🔎 mag_right search find
🔏 lock_with_ink_pen
🔐 closed_lock_with_key secure
🔒 lock locked security private
🔓 unlock unlocked
❤️‍🔥 heart_on_fire
🏳️ white_flag surrender
🏴 black_flag
🏁 checkered_flag finish race
🚩 triangular_flag_on_post flag red_flag
🏳️‍🌈 rainbow_flag pride
✅ white_check_mark check done yes ok
☑️ ballot_box_with_check checked
✔️ heavy_check_mark check done
❌ x cross no wrong cancel
❎ negative_squared_cross_mark
➕ heavy_plus_sign plus add
➖ heavy_minus_sign minus remove
➗ heavy_division_sign divide
✖️ heavy_multiplication_x times multiply
♾️ infinity forever
❓ question help
❔ grey_question
❕ grey_exclamation
❗ exclamation heavy_exclamation_mark bang important
‼️ bangbang
⁉️ interrobang
⚠️ warning caution alert
🚫 no_entry_sign forbidden blocked
⛔ no_entry stop blocked
🛑 stop_sign stop
⭕ o circle
🔴 red_circle red
🟠 orange_circle
🟡 yellow_circle
🟢 green_circle green
🔵 large_blue_circle blue
🟣 purple_circle
⚫ black_circle
⚪ white_circle
🟥 red_square
🟩 green_square
🟦 blue_square
⬛ black_large_square
⬜ white_large_square
🔶 large_orange_diamond
🔷 large_blue_diamond
🔺 small_red_triangle
🔻 small_red_triangle_down
💠 diamond_shape_with_a_dot_inside
🔘 radio_button
🔲 black_square_button
🔳 white_square_button
⬆️ arrow_up up
⬇️ arrow_down down
⬅️ arrow_left left back
➡️ arrow_right right next
↗️ arrow_upper_right
↘️ arrow_lower_right
↙️ arrow_lower_left
↖️ arrow_upper_left
↕️ arrow_up_down
↔️ left_right_arrow
↩️ leftwards_arrow_with_hook return undo
↪️ arrow_right_hook redo
🔄 arrows_counterclockwise refresh sync reload
🔃 arrows_clockwise refresh
🔁 repeat loop
🔀 twisted_rightwards_arrows shuffle merge
▶️ arrow_forward play
⏸️ pause_button pause
⏹️ stop_button
⏺️ record_button
⏩ fast_forward
⏪ rewind
⏭️ next_track_button
⏮️ previous_track_button
🔼 arrow_up_small
🔽 arrow_down_small
🔔 bell notification
🔕 no_bell mute
📣 mega announcement megaphone
📢 loudspeaker announcement
🔇 mute sound silence
🔈 speaker sound
🔉 sound volume
🔊 loud_sound volume
🎵 musical_note music
🎶 notes music
ℹ️ information_source info
🆕 new fresh
🆓 free
🆗 ok
🆙 up
🆒 cool
🆘 sos help emergency
🔝 top
🔜 soon
🔙 back
🔚 end
💲 heavy_dollar_sign
💱 currency_exchange
©️ copyright
®️ registered
™️ tm trademark
#️⃣ hash number
0️⃣ zero
1️⃣ one
2️⃣ two
3️⃣ three
4️⃣ four
5️⃣ five
6️⃣ six
7️⃣ seven
8️⃣ eight
9️⃣ nine
🔟 keycap_ten ten
🔢 1234 numbers
🔤 abc alphabet
🅰️ a blood_type
🅱️ b blood_type
♻️ recycle environment green
⚜️ fleur_de_lis
🔰 beginner
🌀 cyclone swirl
💹 chart
🏧 atm
♿ wheelchair accessibility
🅿️ parking
🚾 wc toilet restroom
🚭 no_smoking
☢️ radioactive
☣️ biohazard
🕐 clock1 time
🕒 clock3 time
🕕 clock6 time
🕘 clock9 time
🕛 clock12 time
`;

export type Emoji = {
  /** The emoji itself. */
  char: string;
  /** The shortcode, without colons ("smile" for :smile:). */
  name: string;
  /** More names and search words. */
  keywords?: string[];
};

let cache: Emoji[] | null = null;
/** The built-in list, about 800 common emoji with GitHub-style shortcodes. */
export function defaultEmoji(): Emoji[] {
  if (cache) return cache;
  cache = [];
  for (const row of DATA.split("\n")) {
    const [char, name, ...keywords] = row.trim().split(/\s+/);
    if (char && name) cache.push({ char, name, keywords });
  }
  return cache;
}
