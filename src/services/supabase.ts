import {createClient} from '@supabase/supabase-js'

const supabaseURL = 'https://wdqhhtvoityafjvrywrn.supabase.co'

const supabaseKEY = 'sb_publishable_lj_Q_oECPstPI4qY4b1VAg_owJgGAEH'

export const supabase = createClient(supabaseURL,supabaseKEY)