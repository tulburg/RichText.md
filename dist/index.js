// src/emoji-data.ts
var DATA = `
\uD83D\uDE00 grinning smile happy
\uD83D\uDE03 smiley happy joy
\uD83D\uDE04 smile happy joy laugh
\uD83D\uDE01 grin happy
\uD83D\uDE06 laughing satisfied laugh
\uD83D\uDE05 sweat_smile hot relief
\uD83E\uDD23 rofl lol laughing
\uD83D\uDE02 joy tears lol laughing
\uD83D\uDE42 slightly_smiling_face smile
\uD83D\uDE43 upside_down_face silly
\uD83D\uDE09 wink flirt
\uD83D\uDE0A blush proud happy
\uD83D\uDE07 innocent angel halo
\uD83E\uDD70 smiling_face_with_three_hearts love crush
\uD83D\uDE0D heart_eyes love crush
\uD83E\uDD29 star_struck eyes wow
\uD83D\uDE18 kissing_heart kiss flirt
\uD83D\uDE17 kissing kiss
\uD83D\uDE1A kissing_closed_eyes kiss
\uD83D\uDE19 kissing_smiling_eyes kiss
\uD83D\uDE0B yum tasty goofy
\uD83D\uDE1B stuck_out_tongue tongue
\uD83D\uDE1C stuck_out_tongue_winking_eye prank silly
\uD83E\uDD2A zany_face crazy goofy
\uD83D\uDE1D stuck_out_tongue_closed_eyes prank
\uD83E\uDD11 money_mouth_face rich
\uD83E\uDD17 hugs hug
\uD83E\uDD2D hand_over_mouth quiet oops
\uD83E\uDD2B shushing_face silence quiet
\uD83E\uDD14 thinking hmm think
\uD83E\uDD10 zipper_mouth_face silence
\uD83E\uDD28 raised_eyebrow suspicious
\uD83D\uDE10 neutral_face meh
\uD83D\uDE11 expressionless blank
\uD83D\uDE36 no_mouth mute silence
\uD83D\uDE0F smirk smug
\uD83D\uDE12 unamused meh
\uD83D\uDE44 roll_eyes eyeroll
\uD83D\uDE2C grimacing awkward
\uD83E\uDD25 lying_face liar
\uD83D\uDE0C relieved calm
\uD83D\uDE14 pensive sad
\uD83D\uDE2A sleepy tired
\uD83E\uDD24 drooling_face
\uD83D\uDE34 sleeping zzz
\uD83D\uDE37 mask sick
\uD83E\uDD12 face_with_thermometer sick
\uD83E\uDD15 face_with_head_bandage hurt
\uD83E\uDD22 nauseated_face sick
\uD83E\uDD2E vomiting_face sick
\uD83E\uDD27 sneezing_face sick
\uD83E\uDD75 hot_face heat sweating
\uD83E\uDD76 cold_face freezing
\uD83E\uDD74 woozy_face dizzy
\uD83D\uDE35 dizzy_face
\uD83E\uDD2F exploding_head mind_blown shocked
\uD83E\uDD20 cowboy_hat_face
\uD83E\uDD73 partying_face party celebration
\uD83D\uDE0E sunglasses cool
\uD83E\uDD13 nerd_face geek
\uD83E\uDDD0 monocle_face
\uD83D\uDE15 confused
\uD83D\uDE1F worried nervous
\uD83D\uDE41 slightly_frowning_face sad
☹️ frowning_face sad
\uD83D\uDE2E open_mouth surprise wow
\uD83D\uDE2F hushed silence
\uD83D\uDE32 astonished amazed
\uD83D\uDE33 flushed embarrassed
\uD83E\uDD7A pleading_face puppy_eyes
\uD83D\uDE26 frowning
\uD83D\uDE27 anguished stunned
\uD83D\uDE28 fearful scared
\uD83D\uDE30 cold_sweat nervous
\uD83D\uDE25 disappointed_relieved phew
\uD83D\uDE22 cry sad tear
\uD83D\uDE2D sob sad cry bawling
\uD83D\uDE31 scream horror shocked
\uD83D\uDE16 confounded
\uD83D\uDE23 persevere struggling
\uD83D\uDE1E disappointed sad
\uD83D\uDE13 sweat
\uD83D\uDE29 weary tired
\uD83D\uDE2B tired_face upset
\uD83E\uDD71 yawning_face bored tired
\uD83D\uDE24 triumph smug
\uD83D\uDE21 rage angry
\uD83D\uDE20 angry mad annoyed
\uD83E\uDD2C cursing_face swearing
\uD83D\uDE08 smiling_imp devil evil
\uD83D\uDC7F imp angry devil
\uD83D\uDC80 skull dead danger
☠️ skull_and_crossbones danger pirate
\uD83D\uDCA9 poop hankey crap
\uD83E\uDD21 clown_face
\uD83D\uDC79 japanese_ogre monster
\uD83D\uDC7B ghost halloween
\uD83D\uDC7D alien ufo
\uD83D\uDC7E space_invader game retro
\uD83E\uDD16 robot bot
\uD83D\uDE3A smiley_cat
\uD83D\uDE38 smile_cat
\uD83D\uDE39 joy_cat
\uD83D\uDE3B heart_eyes_cat
\uD83D\uDE3C smirk_cat
\uD83D\uDE3D kissing_cat
\uD83D\uDE40 scream_cat
\uD83D\uDE3F crying_cat_face
\uD83D\uDE3E pouting_cat
\uD83D\uDE48 see_no_evil monkey blind ignore
\uD83D\uDE49 hear_no_evil monkey deaf
\uD83D\uDE4A speak_no_evil monkey mute
\uD83D\uDC8B kiss lips
\uD83D\uDC8C love_letter email envelope
\uD83D\uDC98 cupid love heart
\uD83D\uDC9D gift_heart chocolates
\uD83D\uDC96 sparkling_heart
\uD83D\uDC97 heartpulse
\uD83D\uDC93 heartbeat
\uD83D\uDC9E revolving_hearts
\uD83D\uDC95 two_hearts
\uD83D\uDC9F heart_decoration
❣️ heavy_heart_exclamation
\uD83D\uDC94 broken_heart
❤️ heart love red_heart
\uD83E\uDDE1 orange_heart
\uD83D\uDC9B yellow_heart
\uD83D\uDC9A green_heart
\uD83D\uDC99 blue_heart
\uD83D\uDC9C purple_heart
\uD83E\uDD0E brown_heart
\uD83D\uDDA4 black_heart
\uD83E\uDD0D white_heart
\uD83D\uDCAF 100 score perfect hundred
\uD83D\uDCA2 anger angry
\uD83D\uDCA5 boom collision explode
\uD83D\uDCAB dizzy star
\uD83D\uDCA6 sweat_drops water workout
\uD83D\uDCA8 dash wind blow fast
\uD83D\uDCAC speech_balloon comment chat
\uD83D\uDCAD thought_balloon thinking
\uD83D\uDCA4 zzz sleeping
\uD83D\uDC4B wave hello goodbye bye
\uD83E\uDD1A raised_back_of_hand
\uD83D\uDD90️ raised_hand_with_fingers_splayed
✋ hand raised_hand highfive stop
\uD83D\uDD96 vulcan_salute prosper spock
\uD83D\uDC4C ok_hand ok perfect
\uD83E\uDD0C pinched_fingers
\uD83E\uDD0F pinching_hand small tiny
✌️ v victory peace
\uD83E\uDD1E crossed_fingers luck hopeful
\uD83E\uDD1F love_you_gesture
\uD83E\uDD18 metal horns rock
\uD83E\uDD19 call_me_hand
\uD83D\uDC48 point_left
\uD83D\uDC49 point_right
\uD83D\uDC46 point_up_2
\uD83D\uDD95 middle_finger fu
\uD83D\uDC47 point_down
☝️ point_up
\uD83D\uDC4D +1 thumbsup yes approve like
\uD83D\uDC4E -1 thumbsdown no dislike
✊ fist raised_fist power
\uD83D\uDC4A punch facepunch fist_oncoming attack
\uD83E\uDD1B fist_left
\uD83E\uDD1C fist_right
\uD83D\uDC4F clap applause praise bravo
\uD83D\uDE4C raised_hands hooray praise
\uD83D\uDC50 open_hands
\uD83E\uDD32 palms_up_together
\uD83E\uDD1D handshake deal agreement
\uD83D\uDE4F pray please hope thanks
✍️ writing_hand
\uD83D\uDC85 nail_care beauty manicure
\uD83E\uDD33 selfie
\uD83D\uDCAA muscle flex strong bicep
\uD83E\uDDE0 brain smart think
\uD83D\uDC40 eyes look see watching
\uD83D\uDC41️ eye
\uD83D\uDC45 tongue taste
\uD83D\uDC44 lips mouth
\uD83D\uDC76 baby child
\uD83E\uDDD2 child kid
\uD83D\uDC66 boy child
\uD83D\uDC67 girl child
\uD83E\uDDD1 adult person
\uD83D\uDC68 man
\uD83D\uDC69 woman
\uD83E\uDDD3 older_adult
\uD83D\uDC74 older_man
\uD83D\uDC75 older_woman
\uD83D\uDE4D frowning_person
\uD83D\uDE4E pouting_face
\uD83D\uDE45 no_good nope
\uD83D\uDE46 ok_person
\uD83D\uDC81 tipping_hand_person information
\uD83D\uDE4B raising_hand question
\uD83D\uDE47 bow sorry
\uD83E\uDD26 facepalm
\uD83E\uDD37 shrug whatever dunno
\uD83E\uDDD1‍\uD83D\uDCBB technologist developer coder programmer
\uD83D\uDC68‍\uD83D\uDCBB man_technologist developer
\uD83D\uDC69‍\uD83D\uDCBB woman_technologist developer
\uD83E\uDDD1‍\uD83C\uDFA8 artist painter designer
\uD83E\uDDD1‍\uD83D\uDE80 astronaut space
\uD83E\uDDD1‍\uD83C\uDF73 cook chef
\uD83E\uDDD1‍\uD83C\uDFEB teacher professor
\uD83E\uDDD1‍\uD83D\uDD2C scientist research
\uD83D\uDD75️ detective sleuth
\uD83D\uDC77 construction_worker
\uD83D\uDC82 guard
\uD83E\uDD77 ninja stealth
\uD83E\uDD34 prince
\uD83D\uDC78 princess
\uD83E\uDDB8 superhero hero
\uD83E\uDDB9 supervillain villain
\uD83E\uDDD9 mage wizard
\uD83E\uDDDA fairy
\uD83E\uDDDB vampire
\uD83E\uDDDC merperson
\uD83E\uDDDD elf
\uD83E\uDDDE genie
\uD83E\uDDDF zombie
\uD83D\uDEB6 walking walk
\uD83C\uDFC3 runner running run
\uD83D\uDC83 dancer dancing
\uD83D\uDD7A man_dancing dance
\uD83D\uDC6F dancers bunny
\uD83E\uDDD8 lotus_position meditation yoga
\uD83D\uDEC0 bath shower
\uD83D\uDC6A family
\uD83D\uDDE3️ speaking_head
\uD83D\uDC64 bust_in_silhouette user
\uD83D\uDC65 busts_in_silhouette users group
\uD83E\uDEC2 people_hugging hug
\uD83D\uDC63 footprints feet
\uD83D\uDC36 dog puppy pet
\uD83D\uDC31 cat kitten pet
\uD83D\uDC2D mouse
\uD83D\uDC39 hamster pet
\uD83D\uDC30 rabbit bunny
\uD83E\uDD8A fox_face fox
\uD83D\uDC3B bear
\uD83D\uDC3C panda_face panda
\uD83D\uDC28 koala
\uD83D\uDC2F tiger
\uD83E\uDD81 lion king
\uD83D\uDC2E cow
\uD83D\uDC37 pig
\uD83D\uDC38 frog
\uD83D\uDC35 monkey_face
\uD83D\uDC12 monkey
\uD83D\uDC14 chicken
\uD83D\uDC27 penguin
\uD83D\uDC26 bird
\uD83D\uDC24 baby_chick
\uD83E\uDD86 duck
\uD83E\uDD85 eagle
\uD83E\uDD89 owl wise
\uD83E\uDD87 bat
\uD83D\uDC3A wolf
\uD83D\uDC17 boar
\uD83D\uDC34 horse
\uD83E\uDD84 unicorn
\uD83D\uDC1D bee honeybee
\uD83D\uDC1B bug insect
\uD83E\uDD8B butterfly
\uD83D\uDC0C snail slow
\uD83D\uDC1E lady_beetle ladybug
\uD83D\uDC1C ant
\uD83D\uDD77️ spider
\uD83D\uDC22 turtle slow
\uD83D\uDC0D snake python
\uD83E\uDD8E lizard
\uD83E\uDD96 t-rex dinosaur
\uD83E\uDD95 sauropod dinosaur
\uD83D\uDC19 octopus
\uD83E\uDD91 squid
\uD83E\uDD80 crab
\uD83D\uDC20 tropical_fish
\uD83D\uDC1F fish
\uD83D\uDC2C dolphin
\uD83D\uDC33 whale
\uD83E\uDD88 shark
\uD83D\uDC0A crocodile
\uD83D\uDC18 elephant
\uD83E\uDD92 giraffe
\uD83D\uDC2A camel
\uD83D\uDC11 sheep
\uD83D\uDC10 goat
\uD83D\uDC3F️ chipmunk squirrel
\uD83E\uDD94 hedgehog
\uD83D\uDC3E paw_prints feet
\uD83D\uDC09 dragon
\uD83C\uDF35 cactus
\uD83C\uDF84 christmas_tree
\uD83C\uDF32 evergreen_tree
\uD83C\uDF33 deciduous_tree tree
\uD83C\uDF34 palm_tree
\uD83C\uDF31 seedling plant sprout growth
\uD83C\uDF3F herb
☘️ shamrock
\uD83C\uDF40 four_leaf_clover luck
\uD83C\uDF41 maple_leaf canada fall
\uD83C\uDF42 fallen_leaf autumn
\uD83C\uDF43 leaves
\uD83C\uDF37 tulip flower
\uD83C\uDF39 rose flower
\uD83C\uDF3A hibiscus flower
\uD83C\uDF38 cherry_blossom flower spring
\uD83C\uDF3C blossom flower
\uD83C\uDF3B sunflower
\uD83D\uDC90 bouquet flowers
\uD83C\uDF44 mushroom
\uD83C\uDF0E earth_americas globe world
\uD83C\uDF0D earth_africa globe world
\uD83C\uDF0F earth_asia globe world
\uD83C\uDF10 globe_with_meridians world web internet
\uD83C\uDF15 full_moon
\uD83C\uDF19 crescent_moon night
\uD83C\uDF1A new_moon_with_face
\uD83C\uDF1D full_moon_with_face
\uD83C\uDF1E sun_with_face
⭐ star
\uD83C\uDF1F star2 glow
✨ sparkles shiny new magic
⚡ zap lightning thunder fast
\uD83D\uDD25 fire flame hot lit
☀️ sunny sun weather
\uD83C\uDF24️ sun_behind_small_cloud
⛅ partly_sunny weather
☁️ cloud weather
\uD83C\uDF27️ cloud_with_rain weather
⛈️ cloud_with_lightning_and_rain storm
❄️ snowflake winter cold
☃️ snowman_with_snow winter
⛄ snowman winter
\uD83C\uDF08 rainbow
☔ umbrella rain
\uD83D\uDCA7 droplet water
\uD83C\uDF0A ocean wave sea
\uD83C\uDF2A️ tornado
\uD83C\uDF4F green_apple fruit
\uD83C\uDF4E apple fruit
\uD83C\uDF50 pear
\uD83C\uDF4A tangerine orange
\uD83C\uDF4B lemon
\uD83C\uDF4C banana
\uD83C\uDF49 watermelon
\uD83C\uDF47 grapes
\uD83C\uDF53 strawberry
\uD83E\uDED0 blueberries
\uD83C\uDF52 cherries
\uD83C\uDF51 peach
\uD83E\uDD6D mango
\uD83C\uDF4D pineapple
\uD83E\uDD65 coconut
\uD83E\uDD5D kiwi_fruit
\uD83C\uDF45 tomato
\uD83E\uDD51 avocado
\uD83C\uDF46 eggplant aubergine
\uD83E\uDD54 potato
\uD83E\uDD55 carrot
\uD83C\uDF3D corn
\uD83C\uDF36️ hot_pepper spicy
\uD83E\uDD66 broccoli
\uD83E\uDDC4 garlic
\uD83E\uDDC5 onion
\uD83E\uDD50 croissant
\uD83C\uDF5E bread toast
\uD83E\uDD56 baguette_bread
\uD83E\uDDC0 cheese
\uD83E\uDD5A egg
\uD83C\uDF73 fried_egg cooking breakfast
\uD83E\uDD5E pancakes breakfast
\uD83E\uDDC7 waffle
\uD83E\uDD53 bacon
\uD83C\uDF57 poultry_leg chicken
\uD83C\uDF56 meat_on_bone
\uD83C\uDF2D hotdog
\uD83C\uDF54 hamburger burger
\uD83C\uDF5F fries
\uD83C\uDF55 pizza
\uD83E\uDD6A sandwich
\uD83C\uDF2E taco
\uD83C\uDF2F burrito
\uD83E\uDD57 green_salad salad healthy
\uD83C\uDF5D spaghetti pasta
\uD83C\uDF5C ramen noodle
\uD83C\uDF72 stew
\uD83C\uDF5B curry
\uD83C\uDF63 sushi
\uD83C\uDF71 bento
\uD83E\uDD5F dumpling
\uD83C\uDF64 fried_shrimp tempura
\uD83C\uDF5A rice
\uD83C\uDF66 icecream
\uD83C\uDF69 doughnut donut
\uD83C\uDF6A cookie
\uD83C\uDF82 birthday cake party
\uD83C\uDF70 cake dessert
\uD83E\uDDC1 cupcake
\uD83C\uDF6B chocolate_bar
\uD83C\uDF6C candy sweet
\uD83C\uDF6D lollipop
\uD83C\uDF6F honey_pot
\uD83C\uDF7C baby_bottle milk
☕ coffee cafe espresso
\uD83C\uDF75 tea green_tea
\uD83E\uDDC3 beverage_box juice
\uD83E\uDD64 cup_with_straw soda
\uD83C\uDF7A beer drink
\uD83C\uDF7B beers cheers
\uD83E\uDD42 clinking_glasses cheers celebration
\uD83C\uDF77 wine_glass wine
\uD83E\uDD43 tumbler_glass whisky
\uD83C\uDF78 cocktail drink
\uD83C\uDF79 tropical_drink
\uD83C\uDF7E champagne bottle celebration
\uD83C\uDF74 fork_and_knife cutlery eat
\uD83E\uDD44 spoon
⚽ soccer football sports
\uD83C\uDFC0 basketball sports
\uD83C\uDFC8 football sports
⚾ baseball sports
\uD83C\uDFBE tennis sports
\uD83C\uDFD0 volleyball
\uD83C\uDFC9 rugby_football
\uD83C\uDFB1 8ball pool billiards
\uD83C\uDFD3 ping_pong
\uD83C\uDFF8 badminton
\uD83E\uDD45 goal_net
⛳ golf
\uD83C\uDFF9 bow_and_arrow archery
\uD83C\uDFA3 fishing_pole_and_fish
\uD83E\uDD4A boxing_glove
\uD83E\uDD4B martial_arts_uniform
⛸️ ice_skate
\uD83C\uDFBF ski
\uD83C\uDFC2 snowboarder
\uD83C\uDFCB️ weight_lifting gym
\uD83D\uDEB4 bicyclist cycling
\uD83C\uDFC6 trophy award winner
\uD83E\uDD47 1st_place_medal gold
\uD83E\uDD48 2nd_place_medal silver
\uD83E\uDD49 3rd_place_medal bronze
\uD83C\uDFC5 medal_sports
\uD83C\uDF96️ medal_military
\uD83C\uDF97️ reminder_ribbon
\uD83C\uDFAB ticket
\uD83C\uDF9F️ tickets
\uD83C\uDFAA circus_tent
\uD83C\uDFAD performing_arts theater drama
\uD83C\uDFA8 art painting design palette
\uD83C\uDFAC clapper film movie
\uD83C\uDFA4 microphone sing karaoke
\uD83C\uDFA7 headphones music earphones
\uD83C\uDFBC musical_score
\uD83C\uDFB9 musical_keyboard piano
\uD83E\uDD41 drum
\uD83C\uDFB7 saxophone
\uD83C\uDFBA trumpet
\uD83C\uDFB8 guitar rock
\uD83C\uDFBB violin
\uD83C\uDFB2 game_die dice gambling
♟️ chess_pawn
\uD83C\uDFAF dart target bullseye goal
\uD83C\uDFB3 bowling
\uD83C\uDFAE video_game game controller
\uD83D\uDD79️ joystick game
\uD83E\uDDE9 jigsaw puzzle
\uD83D\uDE97 car red_car automobile
\uD83D\uDE95 taxi
\uD83D\uDE99 blue_car suv
\uD83D\uDE8C bus
\uD83C\uDFCE️ racing_car
\uD83D\uDE93 police_car
\uD83D\uDE91 ambulance
\uD83D\uDE92 fire_engine
\uD83D\uDE9A truck delivery
\uD83D\uDE9C tractor
\uD83D\uDEF5 motor_scooter
\uD83C\uDFCD️ motorcycle
\uD83D\uDEB2 bike bicycle
\uD83D\uDEF4 kick_scooter
\uD83D\uDEA8 rotating_light alarm siren emergency
\uD83D\uDEA5 traffic_light
\uD83D\uDEA7 construction wip work_in_progress
⚓ anchor ship
⛵ boat sailboat
\uD83D\uDEA4 speedboat ship
\uD83D\uDEA2 ship
✈️ airplane flight travel
\uD83D\uDEEB flight_departure
\uD83D\uDEEC flight_arrival
\uD83D\uDE81 helicopter
\uD83D\uDE80 rocket ship launch deploy
\uD83D\uDEF8 flying_saucer ufo
\uD83D\uDE82 steam_locomotive train
\uD83D\uDE86 train2 train
\uD83D\uDE87 metro subway
\uD83D\uDDFA️ world_map map travel
\uD83E\uDDED compass navigation
\uD83C\uDFD4️ mountain_snow
⛰️ mountain
\uD83C\uDF0B volcano
\uD83C\uDFD5️ camping
\uD83C\uDFD6️ beach_umbrella beach
\uD83C\uDFDD️ desert_island
\uD83C\uDFE0 house home
\uD83C\uDFE1 house_with_garden home
\uD83C\uDFE2 office building work
\uD83C\uDFE5 hospital
\uD83C\uDFE6 bank
\uD83C\uDFE8 hotel
\uD83C\uDFEA convenience_store
\uD83C\uDFEB school
\uD83C\uDFED factory
\uD83C\uDFF0 european_castle castle
\uD83D\uDDFC tokyo_tower
\uD83D\uDDFD statue_of_liberty
⛪ church
\uD83C\uDF03 night_with_stars
\uD83C\uDF06 city_sunset
\uD83C\uDF07 city_sunrise
\uD83C\uDF09 bridge_at_night
\uD83C\uDFA1 ferris_wheel
\uD83C\uDFA2 roller_coaster
⌚ watch time
\uD83D\uDCF1 iphone phone mobile smartphone
\uD83D\uDCF2 calling phone
\uD83D\uDCBB computer laptop desktop
⌨️ keyboard typing
\uD83D\uDDA5️ desktop_computer monitor
\uD83D\uDDA8️ printer
\uD83D\uDDB1️ computer_mouse
\uD83D\uDCBD minidisc
\uD83D\uDCBE floppy_disk save
\uD83D\uDCBF cd disc
\uD83D\uDCC0 dvd
\uD83E\uDDEE abacus
\uD83C\uDFA5 movie_camera film
\uD83D\uDCF7 camera photo
\uD83D\uDCF8 camera_flash photo
\uD83D\uDCF9 video_camera
\uD83D\uDCFA tv television
\uD83D\uDCFB radio
\uD83C\uDF99️ studio_microphone podcast
⏱️ stopwatch timer
⏰ alarm_clock morning
⏳ hourglass_flowing_sand time waiting
⌛ hourglass time
\uD83D\uDCE1 satellite signal
\uD83D\uDD0B battery power
\uD83D\uDD0C electric_plug power
\uD83D\uDCA1 bulb idea light
\uD83D\uDD26 flashlight
\uD83D\uDD6F️ candle
\uD83E\uDDEF fire_extinguisher
\uD83D\uDCB8 money_with_wings expensive
\uD83D\uDCB5 dollar money cash
\uD83D\uDCB6 euro money
\uD83D\uDCB7 pound money
\uD83D\uDCB4 yen money
\uD83D\uDCB0 moneybag money rich
\uD83D\uDCB3 credit_card payment
\uD83D\uDC8E gem diamond jewel
⚖️ balance_scale law justice
\uD83E\uDDF0 toolbox
\uD83D\uDD27 wrench tool fix
\uD83D\uDD28 hammer tool build
⚒️ hammer_and_pick
\uD83D\uDEE0️ hammer_and_wrench tools build
⛏️ pick
\uD83D\uDD29 nut_and_bolt
⚙️ gear settings cog
\uD83E\uDDF1 bricks wall
⛓️ chains
\uD83E\uDDF2 magnet attract
\uD83D\uDD2B gun pistol water_gun
\uD83D\uDCA3 bomb boom
\uD83D\uDD2A hocho knife cut
\uD83D\uDDE1️ dagger
⚔️ crossed_swords battle
\uD83D\uDEE1️ shield security protect
\uD83D\uDD2E crystal_ball fortune
\uD83E\uDDFF nazar_amulet
\uD83D\uDC88 barber
⚗️ alembic chemistry
\uD83D\uDD2D telescope astronomy
\uD83D\uDD2C microscope science lab
\uD83E\uDE79 adhesive_bandage fix bandage
\uD83E\uDE7A stethoscope doctor health
\uD83D\uDC8A pill medicine drug
\uD83D\uDC89 syringe vaccine
\uD83E\uDDEC dna gene biology
\uD83E\uDDA0 microbe virus germ
\uD83E\uDDEA test_tube experiment test lab
\uD83C\uDF21️ thermometer temperature
\uD83E\uDDF9 broom cleaning sweep
\uD83E\uDDFA basket laundry
\uD83E\uDDFB roll_of_paper toilet
\uD83D\uDEBD toilet
\uD83D\uDEBF shower bath
\uD83D\uDEC1 bathtub bath
\uD83E\uDDFC soap clean
\uD83E\uDDFD sponge clean
\uD83D\uDD11 key password lock
\uD83D\uDDDD️ old_key
\uD83D\uDEAA door
\uD83D\uDECB️ couch_and_lamp sofa
\uD83D\uDECF️ bed sleep
\uD83E\uDDF8 teddy_bear toy
\uD83D\uDDBC️ framed_picture art
\uD83D\uDECD️ shopping bags
\uD83D\uDED2 shopping_cart cart
\uD83C\uDF81 gift present birthday
\uD83C\uDF88 balloon party birthday
\uD83C\uDF8F flags
\uD83C\uDF80 ribbon
\uD83C\uDF8A confetti_ball party
\uD83C\uDF89 tada party celebration hooray
\uD83C\uDF8E dolls
\uD83C\uDFEE izakaya_lantern lantern
\uD83C\uDF90 wind_chime
✉️ envelope email letter
\uD83D\uDCE9 envelope_with_arrow email
\uD83D\uDCE8 incoming_envelope email
\uD83D\uDCE7 email e-mail mail
\uD83D\uDCE5 inbox_tray inbox
\uD83D\uDCE4 outbox_tray outbox
\uD83D\uDCE6 package box delivery shipping
\uD83C\uDFF7️ label tag
\uD83D\uDCEA mailbox_closed
\uD83D\uDCEB mailbox
\uD83D\uDCEC mailbox_with_mail
\uD83D\uDCED mailbox_with_no_mail
\uD83D\uDCEE postbox
\uD83D\uDCDC scroll document
\uD83D\uDCC3 page_with_curl document
\uD83D\uDCC4 page_facing_up document file
\uD83D\uDCD1 bookmark_tabs
\uD83D\uDCCA bar_chart stats chart graph
\uD83D\uDCC8 chart_with_upwards_trend graph growth up
\uD83D\uDCC9 chart_with_downwards_trend graph down decline
\uD83D\uDDD2️ spiral_notepad
\uD83D\uDDD3️ spiral_calendar
\uD83D\uDCC6 calendar schedule
\uD83D\uDCC5 date calendar schedule
\uD83D\uDDD1️ wastebasket trash delete bin
\uD83D\uDCC7 card_index
\uD83D\uDDC3️ card_file_box
\uD83D\uDDF3️ ballot_box vote
\uD83D\uDDC4️ file_cabinet
\uD83D\uDCCB clipboard copy paste
\uD83D\uDCC1 file_folder folder directory
\uD83D\uDCC2 open_file_folder folder
\uD83D\uDDC2️ card_index_dividers
\uD83D\uDDDE️ newspaper_roll
\uD83D\uDCF0 newspaper news press
\uD83D\uDCD3 notebook notes
\uD83D\uDCD4 notebook_with_decorative_cover
\uD83D\uDCD2 ledger
\uD83D\uDCD5 closed_book book
\uD83D\uDCD7 green_book book
\uD83D\uDCD8 blue_book book
\uD83D\uDCD9 orange_book book
\uD83D\uDCDA books library read study
\uD83D\uDCD6 book open_book read docs
\uD83D\uDD16 bookmark
\uD83D\uDD17 link url chain
\uD83D\uDCCE paperclip attachment
\uD83D\uDD87️ paperclips
\uD83D\uDCD0 triangular_ruler
\uD83D\uDCCF straight_ruler
\uD83D\uDCCC pushpin pin location
\uD83D\uDCCD round_pushpin pin location
✂️ scissors cut
\uD83D\uDD8A️ pen
\uD83D\uDD8B️ fountain_pen
✒️ black_nib
\uD83D\uDD8C️ paintbrush
\uD83D\uDD8D️ crayon
\uD83D\uDCDD memo pencil note write docs
✏️ pencil2 pencil edit
\uD83D\uDD0D mag search zoom find
\uD83D\uDD0E mag_right search find
\uD83D\uDD0F lock_with_ink_pen
\uD83D\uDD10 closed_lock_with_key secure
\uD83D\uDD12 lock locked security private
\uD83D\uDD13 unlock unlocked
❤️‍\uD83D\uDD25 heart_on_fire
\uD83C\uDFF3️ white_flag surrender
\uD83C\uDFF4 black_flag
\uD83C\uDFC1 checkered_flag finish race
\uD83D\uDEA9 triangular_flag_on_post flag red_flag
\uD83C\uDFF3️‍\uD83C\uDF08 rainbow_flag pride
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
\uD83D\uDEAB no_entry_sign forbidden blocked
⛔ no_entry stop blocked
\uD83D\uDED1 stop_sign stop
⭕ o circle
\uD83D\uDD34 red_circle red
\uD83D\uDFE0 orange_circle
\uD83D\uDFE1 yellow_circle
\uD83D\uDFE2 green_circle green
\uD83D\uDD35 large_blue_circle blue
\uD83D\uDFE3 purple_circle
⚫ black_circle
⚪ white_circle
\uD83D\uDFE5 red_square
\uD83D\uDFE9 green_square
\uD83D\uDFE6 blue_square
⬛ black_large_square
⬜ white_large_square
\uD83D\uDD36 large_orange_diamond
\uD83D\uDD37 large_blue_diamond
\uD83D\uDD3A small_red_triangle
\uD83D\uDD3B small_red_triangle_down
\uD83D\uDCA0 diamond_shape_with_a_dot_inside
\uD83D\uDD18 radio_button
\uD83D\uDD32 black_square_button
\uD83D\uDD33 white_square_button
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
\uD83D\uDD04 arrows_counterclockwise refresh sync reload
\uD83D\uDD03 arrows_clockwise refresh
\uD83D\uDD01 repeat loop
\uD83D\uDD00 twisted_rightwards_arrows shuffle merge
▶️ arrow_forward play
⏸️ pause_button pause
⏹️ stop_button
⏺️ record_button
⏩ fast_forward
⏪ rewind
⏭️ next_track_button
⏮️ previous_track_button
\uD83D\uDD3C arrow_up_small
\uD83D\uDD3D arrow_down_small
\uD83D\uDD14 bell notification
\uD83D\uDD15 no_bell mute
\uD83D\uDCE3 mega announcement megaphone
\uD83D\uDCE2 loudspeaker announcement
\uD83D\uDD07 mute sound silence
\uD83D\uDD08 speaker sound
\uD83D\uDD09 sound volume
\uD83D\uDD0A loud_sound volume
\uD83C\uDFB5 musical_note music
\uD83C\uDFB6 notes music
ℹ️ information_source info
\uD83C\uDD95 new fresh
\uD83C\uDD93 free
\uD83C\uDD97 ok
\uD83C\uDD99 up
\uD83C\uDD92 cool
\uD83C\uDD98 sos help emergency
\uD83D\uDD1D top
\uD83D\uDD1C soon
\uD83D\uDD19 back
\uD83D\uDD1A end
\uD83D\uDCB2 heavy_dollar_sign
\uD83D\uDCB1 currency_exchange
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
\uD83D\uDD1F keycap_ten ten
\uD83D\uDD22 1234 numbers
\uD83D\uDD24 abc alphabet
\uD83C\uDD70️ a blood_type
\uD83C\uDD71️ b blood_type
♻️ recycle environment green
⚜️ fleur_de_lis
\uD83D\uDD30 beginner
\uD83C\uDF00 cyclone swirl
\uD83D\uDCB9 chart
\uD83C\uDFE7 atm
♿ wheelchair accessibility
\uD83C\uDD7F️ parking
\uD83D\uDEBE wc toilet restroom
\uD83D\uDEAD no_smoking
☢️ radioactive
☣️ biohazard
\uD83D\uDD50 clock1 time
\uD83D\uDD52 clock3 time
\uD83D\uDD55 clock6 time
\uD83D\uDD58 clock9 time
\uD83D\uDD5B clock12 time
`;
var cache = null;
function defaultEmoji() {
  if (cache)
    return cache;
  cache = [];
  for (const row of DATA.split(`
`)) {
    const [char, name, ...keywords] = row.trim().split(/\s+/);
    if (char && name)
      cache.push({ char, name, keywords });
  }
  return cache;
}

// src/emoji.ts
function emojiQuery(before, minChars = 2) {
  const m = /(?:^|[\s([{"'])(:([a-z0-9_+-]*))$/i.exec(before);
  if (!m || m[2].length < minChars || m[2].length > 32)
    return null;
  return { at: before.length - m[1].length, query: m[2].toLowerCase() };
}
function emojiShortcode(before) {
  const m = /(?:^|[\s([{"'])(:([a-z0-9_+-]+):)$/i.exec(before);
  return m ? { at: before.length - m[1].length, name: m[2].toLowerCase() } : null;
}
function searchEmoji(list, query, limit = 8) {
  const q = query.toLowerCase();
  if (!q)
    return list.slice(0, limit);
  const scored = [];
  list.forEach((e, i) => {
    const n = e.name.toLowerCase();
    let s = -1;
    if (n === q)
      s = 0;
    else if (n.startsWith(q))
      s = 1;
    else if (n.split(/[_-]/).some((w) => w.startsWith(q)))
      s = 2;
    else if (e.keywords?.some((k) => k.toLowerCase().startsWith(q)))
      s = 3;
    else if (n.includes(q))
      s = 4;
    if (s >= 0)
      scored.push([s, i, e]);
  });
  scored.sort((a, b) => a[0] - b[0] || a[2].name.length - b[2].name.length || a[1] - b[1]);
  return scored.slice(0, limit).map((x) => x[2]);
}
function findEmoji(list, name) {
  const n = name.toLowerCase();
  return list.find((e) => e.name.toLowerCase() === n) ?? list.find((e) => e.keywords?.some((k) => k.toLowerCase() === n));
}

// src/markdown.ts
var LIST_TYPES = new Set(["ul", "ol", "task"]);
var HEADINGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
var isHeading = (t) => /^h[1-6]$/.test(t);
var FENCE = /^\s*```\s*([\w+#.-]*)\s*$/;
function parseMarkdown(md) {
  const out = [];
  let code = null;
  let prevIndent = -1;
  for (const raw of md.replace(/\r/g, "").split(`
`)) {
    if (code) {
      if (/^\s*```\s*$/.test(raw)) {
        if (!code.n)
          out.push({ type: "code", text: "", lang: code.lang || undefined });
        code = null;
      } else {
        out.push({ type: "code", text: raw, lang: code.lang || undefined });
        code.n++;
      }
      continue;
    }
    const f = FENCE.exec(raw);
    if (f) {
      code = { lang: f[1], n: 0 };
      prevIndent = -1;
      continue;
    }
    const line = parseLine(raw, prevIndent);
    prevIndent = LIST_TYPES.has(line.type) ? line.indent ?? 0 : -1;
    out.push(line);
  }
  if (code && !code.n)
    out.push({ type: "code", text: "", lang: code.lang || undefined });
  return out;
}
function parseLine(raw, prevIndent = -1) {
  if (/^\s{0,3}(-{3,}|\*{3,}|_{3,})\s*$/.test(raw))
    return { type: "hr", text: "" };
  let m = /^\s{0,3}(#{1,6})\s+(.*)$/.exec(raw);
  if (m)
    return { type: HEADINGS[m[1].length - 1], text: m[2].replace(/\s+#+\s*$/, "") };
  m = /^\s{0,3}>\s?(.*)$/.exec(raw);
  if (m)
    return { type: "quote", text: m[1] };
  const lead = /^[ \t]*/.exec(raw)[0];
  const indent = Math.max(0, Math.min(prevIndent + 1, Math.floor(lead.replace(/\t/g, "    ").length / 2)));
  const rest = raw.slice(lead.length);
  m = /^(?:[-*+]\s+)?\[( |x|X)?\]\s+(.*)$/.exec(rest);
  if (m)
    return { type: "task", text: m[2], indent, checked: !!m[1]?.trim() };
  m = /^[-*+]\s+(.*)$/.exec(rest);
  if (m)
    return { type: "ul", text: m[1], indent };
  m = /^(\d{1,9})[.)]\s+(.*)$/.exec(rest);
  if (m)
    return { type: "ol", text: m[2], indent, start: Number(m[1]) };
  return { type: "p", text: raw };
}
function numberLines(lines) {
  const counters = [];
  return lines.map((l) => {
    if (!LIST_TYPES.has(l.type)) {
      counters.length = 0;
      return;
    }
    const i = l.indent ?? 0;
    counters.length = Math.min(counters.length, i + 1);
    if (l.type !== "ol") {
      counters.length = Math.min(counters.length, i);
      return;
    }
    counters[i] = counters[i] !== undefined ? counters[i] + 1 : l.start ?? 1;
    return counters[i];
  });
}
function serializeMarkdown(lines) {
  const nums = numberLines(lines);
  const out = [];
  lines.forEach((l, i) => {
    const prev = lines[i - 1];
    const next = lines[i + 1];
    const pad = "    ".repeat(l.indent ?? 0);
    switch (l.type) {
      case "code":
        if (prev?.type !== "code" || prev.lang !== l.lang)
          out.push("```" + (l.lang ?? ""));
        out.push(l.text);
        if (next?.type !== "code" || next.lang !== l.lang)
          out.push("```");
        return;
      case "hr":
        return void out.push("---");
      case "quote":
        return void out.push("> " + l.text);
      case "ul":
        return void out.push(pad + "- " + l.text);
      case "ol":
        return void out.push(pad + `${nums[i]}. ` + l.text);
      case "task":
        return void out.push(pad + `- [${l.checked ? "x" : " "}] ` + l.text);
      case "p":
        return void out.push(l.text);
      default:
        return void out.push("#".repeat(Number(l.type[1])) + " " + l.text);
    }
  });
  return out.join(`
`);
}
var INLINE = /``\s?([^\n]+?)\s?``|`([^`\n]+)`|\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*(?=\S)(.+?)(?<=\S)\*\*(?!\*)|__(?=\S)(.+?)(?<=\S)__|~~(?=\S)(.+?)(?<=\S)~~|(?<![\w*])\*(?=[^\s*])([^*\n]+?)(?<=[^\s*])\*(?!\*)/g;
function parseInline(t) {
  const out = [];
  let last = 0;
  for (const m of t.matchAll(INLINE)) {
    if (m.index > last)
      out.push(t.slice(last, m.index));
    if (m[1] !== undefined || m[2] !== undefined)
      out.push({ tag: "code", text: m[1] ?? m[2] });
    else if (m[3] !== undefined)
      out.push({ tag: "a", href: m[4], kids: parseInline(m[3]) });
    else {
      const [tag, inner] = m[5] !== undefined ? ["b", m[5]] : m[6] !== undefined ? ["u", m[6]] : m[7] !== undefined ? ["s", m[7]] : ["i", m[8]];
      out.push({ tag, kids: parseInline(inner) });
    }
    last = m.index + m[0].length;
  }
  if (last < t.length)
    out.push(t.slice(last));
  return out;
}
var MARKS = { b: "**", i: "*", u: "__", s: "~~", code: "`" };
var TAIL = [
  ["code", /`([^`]+)`$/],
  ["b", /\*\*(\S(?:[^*]*\S)?)\*\*$/],
  ["u", /__(\S(?:[^_]*\S)?)__$/],
  ["s", /~~(\S(?:[^~]*\S)?)~~$/],
  ["i", /(?<![\w*])\*([^\s*](?:[^*]*[^\s*])?)\*$/],
  ["a", /\[([^\]]+)\]\((\S+)\)$/]
];
function inlineTail(before) {
  for (const [tag, re] of TAIL) {
    const m = re.exec(before);
    if (m)
      return { at: m.index, len: m[0].length, tag, text: m[1], href: tag === "a" ? m[2] : undefined };
  }
  return null;
}
function blockShortcut(text) {
  let m = /^(#{1,6}) /.exec(text);
  if (m)
    return { line: { type: HEADINGS[m[1].length - 1] }, len: m[0].length };
  m = /^[-*+] \[( |x)?\] /.exec(text) ?? /^\[( |x)?\] /.exec(text);
  if (m)
    return { line: { type: "task", checked: m[1] === "x", indent: 0 }, len: m[0].length };
  m = /^[-*+] /.exec(text);
  if (m)
    return { line: { type: "ul", indent: 0 }, len: m[0].length };
  m = /^(\d{1,9})[.)] /.exec(text);
  if (m)
    return { line: { type: "ol", indent: 0, start: Number(m[1]) }, len: m[0].length };
  m = /^> /.exec(text);
  if (m)
    return { line: { type: "quote" }, len: m[0].length };
  return null;
}

// src/editor.ts
var INLINE_TAGS = new Set(["B", "STRONG", "I", "EM", "U", "S", "STRIKE", "DEL", "CODE", "A", "BR"]);
var LINE = "rt-line";
function appendInline(parent, toks) {
  for (const t of toks) {
    if (typeof t === "string")
      parent.appendChild(document.createTextNode(t));
    else if (t.tag === "code") {
      const c = document.createElement("code");
      c.textContent = t.text;
      parent.appendChild(c);
    } else {
      const e = document.createElement(t.tag);
      if (t.tag === "a")
        e.setAttribute("href", t.href);
      appendInline(e, t.kids);
      parent.appendChild(e);
    }
  }
}
function setLine(el, l) {
  el.className = LINE;
  el.dataset.type = l.type;
  for (const k of ["indent", "start", "checked", "lang", "n"])
    delete el.dataset[k];
  el.style.removeProperty("--rt-indent");
  if (LIST_TYPES.has(l.type)) {
    el.dataset.indent = String(l.indent ?? 0);
    el.style.setProperty("--rt-indent", String(l.indent ?? 0));
  }
  if (l.type === "ol" && l.start !== undefined)
    el.dataset.start = String(l.start);
  if (l.type === "task" && l.checked)
    el.dataset.checked = "";
  if (l.type === "code" && l.lang)
    el.dataset.lang = l.lang;
  if (l.type === "hr")
    el.contentEditable = "false";
  else
    el.removeAttribute("contenteditable");
}
function lineEl(l) {
  const el = document.createElement("div");
  setLine(el, l);
  if (l.type === "code")
    el.textContent = l.text;
  else if (l.type !== "hr")
    appendInline(el, parseInline(l.text));
  fixBr(el);
  return el;
}
function fixBr(el) {
  if (el.dataset.type === "hr")
    return el.replaceChildren();
  const brs = el.querySelectorAll("br");
  if ((el.textContent ?? "") === "") {
    if (brs.length !== 1 || el.childNodes.length !== 1)
      el.replaceChildren(document.createElement("br"));
  } else
    brs.forEach((b) => b.remove());
}
function tagOf(e) {
  switch (e.tagName) {
    case "B":
    case "STRONG":
      return "b";
    case "I":
    case "EM":
      return "i";
    case "U":
      return "u";
    case "S":
    case "STRIKE":
    case "DEL":
      return "s";
    case "CODE":
      return "code";
    case "A":
      return "a";
  }
  const s = e.style;
  if (s.fontWeight === "bold" || Number(s.fontWeight) >= 600)
    return "b";
  if (s.fontStyle === "italic")
    return "i";
  if (/underline/.test(s.textDecoration || s.textDecorationLine))
    return "u";
  if (/line-through/.test(s.textDecoration || s.textDecorationLine))
    return "s";
  return null;
}
function inlineMd(node) {
  const parts = [];
  for (const n of node.childNodes) {
    if (n.nodeType === Node.TEXT_NODE)
      parts.push({ tag: null, md: (n.textContent ?? "").replace(/[​\n]/g, "") });
    else if (n instanceof HTMLElement) {
      if (n.tagName === "BR")
        continue;
      const tag = tagOf(n);
      const md = tag === "code" ? n.textContent ?? "" : inlineMd(n);
      const last = parts[parts.length - 1];
      if (tag && tag !== "a" && last?.tag === tag)
        last.md += md;
      else
        parts.push({ tag, md, href: tag === "a" ? n.getAttribute("href") ?? "" : undefined });
    }
  }
  return parts.map(({ tag, md, href }) => {
    if (!tag || !md)
      return md;
    if (tag === "a")
      return `[${md}](${href})`;
    if (tag === "code")
      return md.includes("`") ? `\`\` ${md} \`\`` : `\`${md}\``;
    const [, lead, core, trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(md);
    if (!core)
      return md;
    const m = MARKS[tag];
    return lead + m + core + m + trail;
  }).join("");
}
function lineOf(el) {
  const type = el.dataset.type ?? "p";
  const d = el.dataset;
  return {
    type,
    text: type === "code" ? (el.textContent ?? "").replace(/​/g, "") : type === "hr" ? "" : inlineMd(el),
    indent: d.indent ? Number(d.indent) : undefined,
    start: d.start ? Number(d.start) : undefined,
    checked: d.checked !== undefined ? true : undefined,
    lang: d.lang
  };
}
var textLen = (el) => (el.textContent ?? "").length;
function textNodes(el) {
  const out = [];
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n;
  while (n = w.nextNode())
    out.push(n);
  return out;
}
var depth = (n, line) => {
  let d = 0;
  for (let p = n.parentNode;p && p !== line; p = p.parentNode)
    d++;
  return d;
};
function pointAt(line, off) {
  const ts = textNodes(line);
  let at = off;
  for (let i = 0;i < ts.length; i++) {
    const l = ts[i].data.length;
    const next = ts[i + 1];
    if (at < l || at === l && (!next || depth(ts[i], line) <= depth(next, line)))
      return [ts[i], at];
    at -= l;
  }
  return [line, 0];
}
function caretFromPoint(x, y) {
  const d = document;
  if (d.caretPositionFromPoint) {
    const p = d.caretPositionFromPoint(x, y);
    if (!p)
      return null;
    const r = document.createRange();
    r.setStart(p.offsetNode, p.offset);
    return r;
  }
  return document.caretRangeFromPoint?.(x, y) ?? null;
}
var menuSeq = 0;
function createEditor(opts = {}) {
  const ed = document.createElement("div");
  ed.className = `rt-editor${opts.className ? ` ${opts.className}` : ""}`;
  ed.contentEditable = "true";
  ed.spellcheck = opts.spellcheck ?? true;
  ed.setAttribute("role", "textbox");
  ed.setAttribute("aria-multiline", "true");
  if (opts.label)
    ed.setAttribute("aria-label", opts.label);
  if (opts.placeholder)
    ed.dataset.placeholder = opts.placeholder;
  if (!opts.writingSuggestions)
    ed.setAttribute("writingsuggestions", "false");
  const lines = () => [...ed.children];
  let fresh = null;
  let composing = false;
  let destroyed = false;
  function render(ls) {
    const empty = !ls.length || ls.length === 1 && ls[0].type === "p" && !ls[0].text;
    ed.replaceChildren(...empty ? [] : ls.map(lineEl));
    renumber();
  }
  function renumber() {
    const ls = lines();
    const nums = numberLines(ls.map((l) => ({ ...lineOf(l), text: "" })));
    ls.forEach((l, i) => nums[i] !== undefined ? l.dataset.n = String(nums[i]) : delete l.dataset.n);
    ed.classList.toggle("rt-empty", !ls.length || ls.length === 1 && ls[0].dataset.type === "p" && !textLen(ls[0]));
  }
  const text = () => serializeMarkdown(lines().map(lineOf));
  function lineIndexOf(node) {
    let n = node;
    while (n && n.parentNode !== ed)
      n = n.parentNode;
    return n ? lines().indexOf(n) : -1;
  }
  function posOf(node, off) {
    if (node === ed) {
      const ls = lines();
      if (!ls.length)
        return { line: 0, offset: 0 };
      return off >= ls.length ? { line: ls.length - 1, offset: textLen(ls[ls.length - 1]) } : { line: off, offset: 0 };
    }
    const i = lineIndexOf(node);
    if (i < 0)
      return null;
    const r = document.createRange();
    r.setStart(lines()[i], 0);
    r.setEnd(node, off);
    return { line: i, offset: r.toString().length };
  }
  function pos() {
    const sel = getSelection();
    if (!sel?.rangeCount)
      return null;
    const r = sel.getRangeAt(0);
    if (!ed.contains(r.startContainer))
      return null;
    return posOf(r.startContainer, r.startOffset);
  }
  function selLines() {
    const sel = getSelection();
    if (!sel?.rangeCount)
      return [];
    const r = sel.getRangeAt(0);
    const a = posOf(r.startContainer, r.startOffset);
    const b = posOf(r.endContainer, r.endOffset);
    if (!a || !b)
      return [];
    return lines().slice(a.line, b.line + 1);
  }
  function caretAt(node, off) {
    const sel = getSelection();
    if (!sel)
      return;
    const r = document.createRange();
    r.setStart(node, off);
    r.collapse(true);
    sel.removeAllRanges();
    sel.addRange(r);
  }
  function place(p) {
    const ls = lines();
    if (!ls.length)
      return caretAt(ed, 0);
    if (p === "start")
      p = { line: 0, offset: 0 };
    let i = p === "end" ? ls.length - 1 : Math.max(0, Math.min(p.line, ls.length - 1));
    let off = p === "end" ? Infinity : p.offset;
    if (ls[i].dataset.type === "hr") {
      const j = ls.findIndex((l, k) => k > i && l.dataset.type !== "hr");
      i = j >= 0 ? j : i;
      off = 0;
      if (ls[i].dataset.type === "hr")
        return caretAt(ed, i + 1);
    }
    caretAt(...pointAt(ls[i], Math.min(off, textLen(ls[i]))));
  }
  let hist = [];
  let hi = -1;
  let lastPush = 0;
  let lastTyping = false;
  function remember(typing) {
    const md = text();
    const at = pos();
    const now = Date.now();
    if (hi >= 0 && hist[hi].md === md)
      return void (hist[hi].at = at);
    hist = hist.slice(0, hi + 1);
    if (typing && lastTyping && now - lastPush < 800 && hi > 0)
      hist[hi] = { md, at };
    else
      hist.push({ md, at }), hi++;
    if (hist.length > 300)
      hist.shift(), hi--;
    lastPush = now;
    lastTyping = typing;
  }
  function travel(d) {
    const j = hi + d;
    if (j < 0 || j >= hist.length)
      return;
    hi = j;
    lastTyping = false;
    fresh = null;
    closeMenu();
    render(parseMarkdown(hist[j].md));
    place(hist[d < 0 ? j + 1 : j].at ?? "end");
    opts.onChange?.(hist[j].md);
  }
  function changed(typing = false) {
    renumber();
    remember(typing);
    opts.onChange?.(text());
  }
  function normalize() {
    const sel = getSelection();
    const keep = sel?.rangeCount ? [sel.anchorNode, sel.anchorOffset] : null;
    let stray = null;
    for (const n of [...ed.childNodes]) {
      const isLine = n instanceof HTMLElement && n.tagName === "DIV" && n.classList.contains(LINE);
      if (isLine) {
        stray = null;
        continue;
      }
      if (n instanceof HTMLElement && (n.tagName === "DIV" || n.tagName === "P")) {
        if (n.tagName === "P") {
          const d = document.createElement("div");
          d.append(...n.childNodes);
          n.replaceWith(d);
          setLine(d, { type: "p" });
        } else
          setLine(n, { type: "p" });
        stray = null;
        continue;
      }
      if (!stray) {
        stray = document.createElement("div");
        setLine(stray, { type: "p" });
        ed.insertBefore(stray, n);
      }
      stray.appendChild(n);
    }
    let rebuilt = false;
    for (const l of lines()) {
      const odd = [...l.querySelectorAll("*")].some((e) => !INLINE_TAGS.has(e.tagName) && !tagOf(e));
      if (odd || l.dataset.type === "code" && l.querySelector("*:not(br)")) {
        const p = pos();
        l.replaceWith(lineEl(lineOf(l)));
        if (p)
          place(p);
        rebuilt = true;
      } else
        fixBr(l);
    }
    if (!rebuilt && keep?.[0]?.isConnected && ed.contains(keep[0])) {
      const s = getSelection();
      if (s && (s.anchorNode !== keep[0] || s.anchorOffset !== keep[1]))
        caretAt(keep[0], Math.min(keep[1], keep[0].nodeType === Node.TEXT_NODE ? keep[0].data.length : keep[0].childNodes.length));
    }
  }
  function tryBlock(data) {
    const p = pos();
    if (!p)
      return false;
    const l = lines()[p.line];
    if (l?.dataset.type !== "p")
      return false;
    const hit = blockShortcut(l.textContent ?? "");
    if (!hit || p.offset < hit.len || p.offset - data.length >= hit.len)
      return false;
    const r = document.createRange();
    r.setStart(l, 0);
    r.setEnd(...pointAt(l, hit.len));
    r.deleteContents();
    stripEmpty(l);
    setLine(l, hit.line);
    fixBr(l);
    place({ line: p.line, offset: p.offset - hit.len });
    return true;
  }
  function tryInline(data) {
    const sel = getSelection();
    if (!sel?.isCollapsed || sel.anchorNode?.nodeType !== Node.TEXT_NODE)
      return false;
    const node = sel.anchorNode;
    const l = lines()[lineIndexOf(node)];
    if (!l || l.dataset.type === "code" || node.parentElement?.closest("code"))
      return false;
    let caret = [node, sel.anchorOffset];
    const end = sel.anchorOffset;
    const lo = Math.max(0, end - data.length);
    let any = false;
    for (let k = end;k > lo; k--) {
      if (!"*_~`)".includes(node.data[k - 1]))
        continue;
      const hit = inlineTail(node.data.slice(0, k));
      if (!hit)
        continue;
      const after = node.splitText(k);
      const mid = node.splitText(hit.at);
      const el = document.createElement(hit.tag);
      if (hit.tag === "code")
        el.textContent = hit.text;
      else {
        if (hit.tag === "a")
          el.setAttribute("href", hit.href);
        appendInline(el, parseInline(hit.text));
      }
      mid.replaceWith(el);
      if (caret[0] === node && caret[1] >= k)
        caret = [after, caret[1] - k];
      if (!any && caret[0] === after && caret[1] === 0)
        fresh = { el, tag: hit.tag, href: hit.href };
      any = true;
      if (!after.data && caret[0] !== after)
        after.remove();
      k = hit.at + 1;
    }
    if (!any)
      return false;
    if (caret[0] instanceof Text && !caret[0].data && fresh) {
      const el = fresh.el;
      caret[0].remove();
      const r = document.createRange();
      r.setStartAfter(el);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
    } else
      caretAt(...caret);
    if (!node.data)
      node.remove();
    return true;
  }
  const endOf = (el, line) => {
    const r = document.createRange();
    r.setStart(line, 0);
    r.setEndAfter(el);
    return r.toString().length;
  };
  function atFresh() {
    if (!fresh?.el.isConnected)
      return fresh = null;
    const p = pos();
    const l = lines()[lineIndexOf(fresh.el)];
    const sel = getSelection();
    if (!p || !l || !sel?.isCollapsed || lines()[p.line] !== l || p.offset !== endOf(fresh.el, l))
      return null;
    return l;
  }
  function stripEmpty(l) {
    for (const e of [...l.querySelectorAll("b,strong,i,em,u,s,strike,del,code,a,span")])
      if (!e.textContent)
        e.remove();
  }
  function newLine(l) {
    const el = document.createElement("div");
    setLine(el, l);
    return el;
  }
  function deleteSelection() {
    const sel = getSelection();
    if (!sel?.rangeCount || sel.isCollapsed)
      return;
    const r = sel.getRangeAt(0);
    const ls = lines();
    const pa = posOf(r.startContainer, r.startOffset);
    const pb = posOf(r.endContainer, r.endOffset);
    if (pa && pb && pa.line === 0 && pa.offset === 0 && pb.line === ls.length - 1 && pb.offset >= textLen(ls[ls.length - 1])) {
      render([]);
      return caretAt(ed, 0);
    }
    const a = ls[lineIndexOf(r.startContainer)] ?? (pa ? ls[pa.line] : undefined);
    const b = ls[lineIndexOf(r.endContainer)] ?? (pb ? ls[pb.line] : undefined);
    r.deleteContents();
    if (a && b && a !== b && a.isConnected && b.isConnected) {
      while (a.nextElementSibling && a.nextElementSibling !== b)
        a.nextElementSibling.remove();
      const p = pos();
      for (const n of [...b.childNodes])
        if (!(n instanceof HTMLBRElement))
          a.appendChild(n);
      b.remove();
      if (p)
        place(p);
    }
    for (const x of [a, b]) {
      if (!x?.isConnected)
        continue;
      const p = pos();
      stripEmpty(x);
      fixBr(x);
      if (p)
        place(p);
    }
  }
  function merge(a, b) {
    const at = { line: lines().indexOf(a), offset: textLen(a) };
    if (!textLen(a) && a.dataset.type === "p") {
      a.remove();
      return place({ line: at.line, offset: 0 });
    }
    if (a.dataset.type === "code" || b.dataset.type === "code")
      a.append(b.textContent ?? "");
    else
      for (const n of [...b.childNodes])
        if (!(n instanceof HTMLBRElement))
          a.appendChild(n);
    b.remove();
    a.normalize();
    fixBr(a);
    place(at);
  }
  function enter() {
    fresh = null;
    deleteSelection();
    let p = pos();
    if (!lines().length) {
      render([
        { type: "p", text: "" },
        { type: "p", text: "" }
      ]);
      ed.classList.remove("rt-empty");
      return place({ line: 1, offset: 0 });
    }
    if (!p)
      return;
    const l = lines()[p.line];
    const type = l.dataset.type;
    const t = l.textContent ?? "";
    const atEnd = p.offset === t.length;
    const indent = Number(l.dataset.indent ?? 0);
    if (type === "code") {
      const next2 = l.nextElementSibling;
      if (t.trim() === "```" || !t && atEnd && next2?.dataset.type !== "code" && l.previousElementSibling?.getAttribute("data-type") === "code") {
        setLine(l, { type: "p" });
        l.replaceChildren(document.createElement("br"));
        return place({ line: p.line, offset: 0 });
      }
    } else if (type === "p" && atEnd && /^(-{3,}|\*{3,}|_{3,})$/.test(t)) {
      setLine(l, { type: "hr" });
      fixBr(l);
      const n2 = newLine({ type: "p" });
      fixBr(n2);
      l.after(n2);
      return place({ line: p.line + 1, offset: 0 });
    } else if (type === "p" && atEnd && /^```[\w+#.-]*$/.test(t)) {
      setLine(l, { type: "code", lang: t.slice(3) || undefined });
      l.replaceChildren(document.createElement("br"));
      return place({ line: p.line, offset: 0 });
    } else if ((LIST_TYPES.has(type) || type === "quote") && !t) {
      if (indent > 0)
        setLine(l, { ...lineOf(l), indent: indent - 1 });
      else
        setLine(l, { type: "p" });
      renumber();
      return place(p);
    } else if (isHeading(type) && p.offset === 0 && t) {
      const n2 = newLine({ type: "p" });
      fixBr(n2);
      l.before(n2);
      return place({ line: p.line + 1, offset: 0 });
    }
    const r = document.createRange();
    r.setStart(...pointAt(l, p.offset));
    r.setEnd(l, l.childNodes.length);
    const tail = r.extractContents();
    const next = type === "code" ? { type, lang: l.dataset.lang } : LIST_TYPES.has(type) ? { type, indent } : type === "quote" ? { type } : { type: "p" };
    const n = newLine(next);
    n.append(tail);
    for (const x of [l, n])
      stripEmpty(x), fixBr(x);
    l.after(n);
    p = { line: p.line + 1, offset: 0 };
    place(p);
  }
  function backspace() {
    const sel = getSelection();
    if (!sel?.isCollapsed)
      return false;
    const f = atFresh();
    if (f && fresh) {
      const { el, tag, href } = fresh;
      const inner = tag === "code" ? el.textContent ?? "" : inlineMd(el);
      const mark = MARKS[tag];
      const src = tag === "a" ? `[${inner}](${href}` : `${mark}${inner}${mark.slice(0, -1)}`;
      const start = endOf(el, f) - textLen(el);
      el.replaceWith(document.createTextNode(src));
      fresh = null;
      f.normalize();
      place({ line: lines().indexOf(f), offset: start + src.length });
      return true;
    }
    const p = pos();
    if (!p || p.offset !== 0)
      return false;
    const l = lines()[p.line];
    if (!l)
      return false;
    const type = l.dataset.type;
    const prev = l.previousElementSibling;
    if (type !== "p" && !(type === "code" && prev?.dataset.type === "code")) {
      setLine(l, { type: "p" });
      if (type === "code") {
        const t = l.textContent ?? "";
        l.replaceChildren(t ? document.createTextNode(t) : document.createElement("br"));
      }
      place(p);
      return true;
    }
    if (!prev)
      return true;
    if (prev.dataset.type === "hr") {
      prev.remove();
      place({ line: p.line - 1, offset: 0 });
      return true;
    }
    merge(prev, l);
    return true;
  }
  function forwardDelete() {
    const sel = getSelection();
    if (!sel?.isCollapsed)
      return false;
    const p = pos();
    if (!p)
      return false;
    const l = lines()[p.line];
    if (!l || p.offset !== textLen(l))
      return false;
    const next = l.nextElementSibling;
    if (!next)
      return true;
    if (next.dataset.type === "hr")
      next.remove(), place(p);
    else
      merge(l, next);
    return true;
  }
  function tab(out) {
    const p = pos();
    const ls = selLines();
    let any = false;
    for (const l of ls) {
      const type = l.dataset.type;
      if (type === "code" && ls.length === 1 && !out) {
        insertPlain("  ");
        return;
      }
      if (!LIST_TYPES.has(type))
        continue;
      const cur = Number(l.dataset.indent ?? 0);
      const prev = l.previousElementSibling;
      const max = prev && LIST_TYPES.has(prev.dataset.type) ? Number(prev.dataset.indent ?? 0) + 1 : 0;
      const to = out ? Math.max(0, cur - 1) : Math.min(max, cur + 1);
      if (to !== cur)
        setLine(l, { ...lineOf(l), indent: to }), any = true;
    }
    if (any) {
      if (p)
        place(p);
      changed();
    }
  }
  function insertPlain(t) {
    const sel = getSelection();
    if (!sel?.rangeCount)
      return;
    if (!sel.isCollapsed)
      deleteSelection();
    const r = sel.getRangeAt(0);
    let node = r.startContainer;
    let off = r.startOffset;
    if (node.nodeType !== Node.TEXT_NODE) {
      const tn = document.createTextNode("");
      r.insertNode(tn);
      node = tn;
      off = 0;
    }
    node.insertData(off, t);
    caretAt(node, off + t.length);
    const l = lines()[lineIndexOf(node)];
    if (l)
      fixBr(l);
    changed();
  }
  function insertMarkdown(md) {
    fresh = null;
    closeMenu();
    deleteSelection();
    let p = pos();
    if (!lines().length) {
      render(parseMarkdown(md));
      place("end");
      return changed();
    }
    if (!p)
      return;
    const l = lines()[p.line];
    const inCode = l.dataset.type === "code";
    const parsed = inCode ? md.split(`
`).map((t) => ({ type: "code", text: t, lang: l.dataset.lang })) : parseMarkdown(md);
    if (!parsed.length)
      return;
    const r = document.createRange();
    r.setStart(...pointAt(l, p.offset));
    r.setEnd(l, l.childNodes.length);
    const tail = r.extractContents();
    const [first, ...rest] = parsed;
    if (!textLen(l) && l.dataset.type === "p" && !inCode)
      setLine(l, first);
    const firstEl = lineEl(first);
    l.querySelectorAll("br").forEach((b) => b.remove());
    l.append(...firstEl.childNodes);
    let last = l;
    for (const x of rest) {
      const e = lineEl(x);
      last.after(e);
      last = e;
    }
    const off = textLen(last);
    last.querySelectorAll("br").forEach((b) => b.remove());
    last.append(tail);
    last.normalize();
    for (const x of new Set([l, last]))
      stripEmpty(x), fixBr(x);
    p = { line: lines().indexOf(last), offset: off };
    place(p);
    changed();
  }
  function selectionMarkdown() {
    const sel = getSelection();
    if (!sel?.rangeCount || sel.isCollapsed)
      return null;
    const r = sel.getRangeAt(0);
    if (!ed.contains(r.commonAncestorContainer))
      return null;
    const a = posOf(r.startContainer, r.startOffset);
    const b = posOf(r.endContainer, r.endOffset);
    if (!a || !b)
      return null;
    const out = [];
    const html = document.createElement("div");
    for (let i = a.line;i <= b.line; i++) {
      const l = lines()[i];
      if (!l)
        continue;
      const lr = document.createRange();
      lr.selectNodeContents(l);
      if (i === a.line && l.contains(r.startContainer))
        lr.setStart(r.startContainer, r.startOffset);
      if (i === b.line && l.contains(r.endContainer))
        lr.setEnd(r.endContainer, r.endOffset);
      const part = l.cloneNode(false);
      part.append(lr.cloneContents());
      out.push(lineOf(part));
      html.append(part);
    }
    if (out.length === 1 && a.line === b.line) {
      const l = out[0];
      if (a.offset > 0 || b.offset < textLen(lines()[a.line]))
        return { md: l.text, html: html.innerHTML };
    }
    return { md: serializeMarkdown(out), html: html.innerHTML };
  }
  const emo = opts.emoji === false ? null : { list: typeof opts.emoji === "object" && opts.emoji.list || defaultEmoji(), minChars: typeof opts.emoji === "object" && opts.emoji.minChars || 2, limit: typeof opts.emoji === "object" && opts.emoji.limit || 8, container: typeof opts.emoji === "object" ? opts.emoji.container : undefined };
  const menuId = `rt-emoji-${++menuSeq}`;
  let menu = null;
  let dismissed = null;
  function caretText() {
    const sel = getSelection();
    if (!sel?.isCollapsed || sel.anchorNode?.nodeType !== Node.TEXT_NODE || !ed.contains(sel.anchorNode))
      return null;
    const node = sel.anchorNode;
    const l = lines()[lineIndexOf(node)];
    if (!l || l.dataset.type === "code" || node.parentElement?.closest("code"))
      return null;
    return { node, off: sel.anchorOffset };
  }
  function replaceText(node, from, to, t) {
    node.replaceData(from, to - from, t);
    caretAt(node, from + t.length);
  }
  function convertShortcodes(typed) {
    if (!emo || !typed.includes(":"))
      return;
    const c = caretText();
    if (!c)
      return;
    let off = c.off;
    const lo = Math.max(0, c.off - typed.length);
    for (let k = off;k > lo; k--) {
      if (c.node.data[k - 1] !== ":")
        continue;
      const sc = emojiShortcode(c.node.data.slice(0, k));
      const e = sc && findEmoji(emo.list, sc.name);
      if (!sc || !e)
        continue;
      c.node.replaceData(sc.at, k - sc.at, e.char);
      off -= k - sc.at - e.char.length;
      k = sc.at + 1;
    }
    if (off !== c.off)
      caretAt(c.node, off);
  }
  function updateEmoji() {
    if (!emo)
      return false;
    const c = caretText();
    if (!c)
      return closeMenu(), false;
    const before = c.node.data.slice(0, c.off);
    const q = emojiQuery(before, emo.minChars);
    if (!q || dismissed && dismissed.node === c.node && dismissed.at === q.at)
      return closeMenu(), false;
    dismissed = null;
    const items = searchEmoji(emo.list, q.query, emo.limit);
    if (!items.length)
      return closeMenu(), false;
    openMenu(c.node, q.at, items);
    return false;
  }
  function openMenu(node, at, items) {
    if (!menu) {
      const el = document.createElement("div");
      el.className = "rt-emoji-menu";
      el.id = menuId;
      el.setAttribute("role", "listbox");
      el.setAttribute("aria-label", "Emoji");
      el.addEventListener("mousedown", (e) => {
        e.preventDefault();
        const i = e.target.closest("[data-i]")?.dataset.i;
        if (i !== undefined)
          choose(Number(i));
      });
      el.addEventListener("mousemove", (e) => {
        const i = e.target.closest("[data-i]")?.dataset.i;
        if (i !== undefined && menu && Number(i) !== menu.active)
          menu.active = Number(i), drawMenu();
      });
      (emo?.container ?? document.body).appendChild(el);
      menu = { el, node, at, items, active: 0 };
      ed.setAttribute("aria-controls", menuId);
      ed.setAttribute("aria-expanded", "true");
    } else {
      const same = menu.items.map((e) => e.char).join() === items.map((e) => e.char).join();
      Object.assign(menu, { node, at, items, active: same ? menu.active : 0 });
    }
    drawMenu();
    positionMenu();
  }
  function drawMenu() {
    if (!menu)
      return;
    const m = menu;
    m.el.replaceChildren(...m.items.map((e, i) => {
      const row = document.createElement("div");
      row.className = `rt-emoji-item${i === m.active ? " rt-active" : ""}`;
      row.id = `${menuId}-${i}`;
      row.dataset.i = String(i);
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", String(i === m.active));
      const ch = document.createElement("span");
      ch.className = "rt-emoji-char";
      ch.textContent = e.char;
      const nm = document.createElement("span");
      nm.className = "rt-emoji-name";
      nm.textContent = `:${e.name}:`;
      row.append(ch, nm);
      return row;
    }));
    ed.setAttribute("aria-activedescendant", `${menuId}-${m.active}`);
    m.el.querySelector(".rt-active")?.scrollIntoView({ block: "nearest" });
  }
  function positionMenu() {
    if (!menu)
      return;
    const r = document.createRange();
    const at = Math.min(menu.at, menu.node.data.length);
    r.setStart(menu.node, at);
    r.setEnd(menu.node, Math.min(at + 1, menu.node.data.length));
    const rect = r.getClientRects()[0] ?? menu.node.parentElement.getBoundingClientRect();
    const el = menu.el;
    el.style.position = "fixed";
    el.style.left = "0px";
    el.style.top = "0px";
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const left = Math.max(8, Math.min(rect.left, innerWidth - w - 8));
    const below = rect.bottom + 4;
    const top = below + h > innerHeight - 8 && rect.top - h - 4 > 8 ? rect.top - h - 4 : below;
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }
  function closeMenu() {
    if (!menu)
      return;
    menu.el.remove();
    menu = null;
    ed.removeAttribute("aria-controls");
    ed.removeAttribute("aria-activedescendant");
    ed.setAttribute("aria-expanded", "false");
  }
  function choose(i) {
    if (!menu)
      return;
    const { node, at, items } = menu;
    const e = items[i];
    const c = caretText();
    closeMenu();
    if (!e || !node.isConnected || node.data[at] !== ":")
      return;
    const end = c && c.node === node ? c.off : at + 1 + (/^[a-z0-9_+-]*/i.exec(node.data.slice(at + 1))?.[0].length ?? 0);
    replaceText(node, at, end, e.char);
    changed();
  }
  function menuKey(e) {
    if (!menu)
      return false;
    const n = menu.items.length;
    switch (e.key) {
      case "ArrowDown":
        menu.active = (menu.active + 1) % n;
        break;
      case "ArrowUp":
        menu.active = (menu.active - 1 + n) % n;
        break;
      case "Enter":
      case "Tab":
        if (e.shiftKey || e.metaKey || e.ctrlKey || e.altKey)
          return false;
        e.preventDefault();
        choose(menu.active);
        return true;
      case "Escape":
        dismissed = { node: menu.node, at: menu.at };
        closeMenu();
        e.preventDefault();
        e.stopPropagation();
        return true;
      default:
        return false;
    }
    e.preventDefault();
    drawMenu();
    return true;
  }
  const on = (t, type, fn, o) => {
    t.addEventListener(type, fn, o);
    offs.push(() => t.removeEventListener(type, fn, o));
  };
  const offs = [];
  on(ed, "beforeinput", (e) => {
    if (e.isComposing || composing)
      return;
    switch (e.inputType) {
      case "historyUndo":
        e.preventDefault();
        return travel(-1);
      case "historyRedo":
        e.preventDefault();
        return travel(1);
      case "insertParagraph":
      case "insertLineBreak":
        e.preventDefault();
        enter();
        return changed();
      case "deleteContentBackward":
        if (backspace())
          e.preventDefault(), changed(), updateEmoji();
        return;
      case "deleteContentForward":
        if (forwardDelete())
          e.preventDefault(), changed();
        return;
      case "insertText": {
        const l = atFresh();
        if (!l || !fresh || !e.data)
          return;
        e.preventDefault();
        const el = fresh.el;
        fresh = null;
        let t = el.nextSibling;
        if (!(t instanceof Text))
          el.after(t = document.createTextNode(""));
        t.insertData(0, e.data);
        caretAt(t, e.data.length);
        afterTyping(e.data);
        return;
      }
    }
  });
  function afterTyping(data) {
    if (data?.includes(" ") && tryBlock(data))
      fresh = null;
    if (data)
      convertShortcodes(data);
    if (data && /[*_~`)]/.test(data))
      tryInline(data);
    updateEmoji();
    changed(true);
  }
  on(ed, "input", (e) => {
    if (e.isComposing || composing)
      return;
    normalize();
    if (e.inputType === "insertText") {
      fresh = null;
      return afterTyping(e.data);
    }
    fresh = null;
    if (e.inputType?.startsWith("delete"))
      updateEmoji();
    else
      closeMenu();
    changed(e.inputType?.startsWith("delete"));
  });
  let composedAfter = null;
  on(ed, "compositionstart", () => {
    composing = true;
    composedAfter = atFresh() && fresh ? { el: fresh.el, len: textLen(fresh.el) } : null;
    fresh = null;
    closeMenu();
  });
  on(ed, "compositionend", (e) => {
    composing = false;
    const data = e.data;
    const after = composedAfter;
    composedAfter = null;
    setTimeout(() => {
      if (composing || destroyed)
        return;
      normalize();
      if (after?.el.isConnected && textLen(after.el) > after.len) {
        const r = document.createRange();
        r.setStart(...pointAt(after.el, after.len));
        r.setEnd(after.el, after.el.childNodes.length);
        const t = document.createTextNode(r.extractContents().textContent ?? "");
        after.el.after(t);
        caretAt(t, t.data.length);
      }
      afterTyping(data || null);
    }, 0);
  });
  on(ed, "keydown", (e) => {
    if (e.isComposing || composing || e.keyCode === 229)
      return;
    if (menuKey(e))
      return;
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === "Enter" && mod && opts.onSubmit) {
      e.preventDefault();
      return opts.onSubmit(text());
    }
    if (e.key === "Enter") {
      e.preventDefault();
      enter();
      return changed();
    }
    if (e.key === "Tab") {
      if (!selLines().some((l) => LIST_TYPES.has(l.dataset.type) || l.dataset.type === "code"))
        return;
      e.preventDefault();
      return tab(e.shiftKey);
    }
    if (mod && !e.altKey && (e.key === "z" || e.key === "Z")) {
      e.preventDefault();
      return travel(e.shiftKey ? 1 : -1);
    }
    if (e.ctrlKey && !e.metaKey && !e.altKey && (e.key === "y" || e.key === "Y")) {
      e.preventDefault();
      return travel(1);
    }
    if (mod && !e.altKey && !e.shiftKey && /^[biu]$/i.test(e.key)) {
      e.preventDefault();
      if (selLines().some((l) => l.dataset.type === "code" || l.dataset.type === "hr"))
        return;
      const k = e.key.toLowerCase();
      document.execCommand(k === "b" ? "bold" : k === "i" ? "italic" : "underline");
      normalize();
      return changed();
    }
    if (/^(Arrow|Home|End|Page|Escape)/.test(e.key)) {
      fresh = null;
      closeMenu();
    }
  });
  on(ed, "mousedown", (e) => {
    fresh = null;
    closeMenu();
    const l = e.target.closest?.(`.${LINE}[data-type="task"]`);
    if (l && e.target === l && e.offsetX < parseFloat(getComputedStyle(l).paddingLeft)) {
      e.preventDefault();
      if (l.dataset.checked !== undefined)
        delete l.dataset.checked;
      else
        l.dataset.checked = "";
      changed();
    }
  });
  on(ed, "click", (e) => {
    const a = e.target.closest?.("a");
    if (a && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      window.open(a.getAttribute("href") ?? "", "_blank", "noopener,noreferrer");
    }
  });
  on(ed, "paste", (e) => {
    e.preventDefault();
    const files = e.clipboardData?.files;
    if (files?.length)
      return void opts.onFiles?.([...files]);
    const t = e.clipboardData?.getData("text/plain") ?? "";
    if (t)
      insertMarkdown(t.replace(/\r/g, ""));
  });
  on(ed, "copy", (e) => {
    const s = selectionMarkdown();
    if (!s || !e.clipboardData)
      return;
    e.preventDefault();
    e.clipboardData.setData("text/plain", s.md);
    e.clipboardData.setData("text/html", s.html);
  });
  on(ed, "cut", (e) => {
    const s = selectionMarkdown();
    if (!s || !e.clipboardData)
      return;
    e.preventDefault();
    e.clipboardData.setData("text/plain", s.md);
    e.clipboardData.setData("text/html", s.html);
    deleteSelection();
    changed();
  });
  on(ed, "dragstart", (e) => e.preventDefault());
  on(ed, "drop", (e) => {
    e.preventDefault();
    const files = e.dataTransfer?.files;
    if (files?.length)
      return void opts.onFiles?.([...files]);
    const t = e.dataTransfer?.getData("text/plain");
    if (!t)
      return;
    const r = caretFromPoint(e.clientX, e.clientY);
    ed.focus();
    if (r && ed.contains(r.startContainer))
      caretAt(r.startContainer, r.startOffset);
    insertMarkdown(t.replace(/\r/g, ""));
  });
  on(ed, "blur", () => closeMenu());
  on(window, "resize", () => positionMenu());
  on(window, "scroll", () => positionMenu(), { capture: true, passive: true });
  function setMarkdown(md) {
    closeMenu();
    fresh = null;
    render(md ? parseMarkdown(md) : []);
    hist = [{ md: text(), at: null }];
    hi = 0;
    lastTyping = false;
  }
  setMarkdown(opts.value ?? "");
  opts.parent?.appendChild(ed);
  return {
    element: ed,
    getMarkdown: text,
    setMarkdown,
    insertMarkdown(md) {
      if (!pos()) {
        ed.focus();
        place("end");
      }
      insertMarkdown(md);
    },
    focus(at) {
      const p = pos();
      ed.focus({ preventScroll: true });
      place(at ?? p ?? "end");
    },
    getCaret: pos,
    setCaret: place,
    undo: () => travel(-1),
    redo: () => travel(1),
    destroy() {
      destroyed = true;
      closeMenu();
      offs.forEach((f) => f());
      ed.remove();
    }
  };
}
export {
  serializeMarkdown,
  searchEmoji,
  parseMarkdown,
  parseLine,
  parseInline,
  numberLines,
  inlineTail,
  findEmoji,
  emojiShortcode,
  emojiQuery,
  defaultEmoji,
  createEditor,
  blockShortcut,
  MARKS,
  LIST_TYPES
};
