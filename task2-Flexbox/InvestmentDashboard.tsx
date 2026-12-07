import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';

const InvestmentDashboard = () => {
  return (
    <View style={styles.container}>

      {/* Scrollable Dashboard Body */}
      <ScrollView style={styles.scrollBody}>

        {/* Investment Summary */}
        <Image
          source={require('./assets/investment.webp')}
          style={styles.summaryImage}
          resizeMode="cover"
        />

        {/* Location Map */}
        <Image
          source={require('./assets/location.webp')}
          style={styles.mapImage}
          resizeMode="cover"
        />

        {/* Available Stocks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
               <Text style={styles.sectionTitle}>Available Stocks</Text>
               <Text style={styles.seeAll}>See all ❯</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.card}>
              <Image
                source={require('./assets/millmado1.webp')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>Millmando</Text>
              <Text style={styles.cardDescription}>
                15.8% returns in 3 months
              </Text>
            </View>

            <View style={styles.card}>
              <Image
                source={require('./assets/millmado2.webp')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>Millmando</Text>
              <Text style={styles.cardDescription}>
                7.5% returns in 9 months
              </Text>
            </View>
          </ScrollView>
        </View>

        {/* Active Investments */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Investments</Text>
            <Text style={styles.seeAll}>See all ❯</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.card}>
              <Image
                source={require('./assets/millmando1.webp')}
                style={styles.cardImage}
              />
              <View style={styles.cardInfo}>
                 <Text style={styles.cardTitle}>Millmando</Text>
                 <Text style={styles.percentage}>⌃ 0.523</Text>
              </View>
              <Text style={styles.cardDescription}>
                15.8% returns in 3 months
              </Text>
            </View>

            <View style={styles.card}>
              <Image
                source={require('./assets/millmando2.webp')}
                style={styles.cardImage}
              />
              <View style={styles.cardInfo}>
                 <Text style={styles.cardTitle}>Millmando</Text>
                 <Text style={styles.percentage}>⌃ 0.267</Text>
              </View>
              <Text style={styles.cardDescription}>
                7.5% returns in 9 months
              </Text>
            </View>
          </ScrollView>
        </View>

      </ScrollView>

      {/* Fixed Bottom Navigation */}
        <View style={styles.footer}>
          <Image
           source={require('./assets/bottom-bar.webp')}
           style={styles.bottomBar}
           resizeMode="stretch"
          />
        </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  scrollBody: {
    flex: 1,
  },

  summaryImage: {
    width: '100%',
    height: 165,
    marginBottom: 12,
    borderRadius:24,
  },

  mapImage: {
    width: '100%',
    height: 220,
    borderRadius: 25,
    marginBottom: 20,
  },

  section: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#17251F',
  },
  sectionHeader: {
   flexDirection: 'row',
   justifyContent: 'space-between',
   alignItems: 'center',
   marginHorizontal: 16,
   marginBottom: 12,
  },

  seeAll: {
   backgroundColor: '#15231E',
   color: '#FFFFFF',
   paddingHorizontal: 18,
   paddingVertical: 8,
   borderRadius: 25,
   fontSize: 14,
  },  

  card: {
    width: 260,
    backgroundColor: '#15231E',
    borderRadius: 22,
    padding: 12,
    marginLeft: 12,
    marginBottom: 10,
  },

  cardImage: {
    width: '100%',
    height: 145,
    borderRadius: 12,
  },
  cardInfo: {
   flexDirection: 'row',
   justifyContent: 'space-between',
   alignItems: 'center',
   marginTop: 8,
},

  percentage: {
   color: '#8BCBA5',
   backgroundColor: '#263D33',
   paddingHorizontal: 10,
   paddingVertical: 5,
   borderRadius: 20,
   fontSize: 13,
},

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },

  cardDescription: {
    color: '#FFFFFF',
    fontSize: 13,
    marginTop: 8,
  },

  footer: {
   height: 85,
   backgroundColor: '#0C110F',
   justifyContent: 'center',
  },

  bottomBar: {
   width: '100%',
   height: 75,
  },  

  navItem: {
    alignItems: 'center',
  },

  navText: {
    color: '#FFFFFF',
    fontSize: 15,
  },
});

export default InvestmentDashboard;