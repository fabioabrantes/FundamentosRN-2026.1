import { useState } from "react";
import { Alert, FlatList, ScrollView, Text, View } from "react-native";

import { ButtonCustom } from "../../components/ButtonCustom";
import { Input } from "../../components/Input";
import { CardParticipant } from "../../components/CardParticipant";
import { ModalCustom } from "../../components/ModalCustom";

import { styles } from "./styles";

type UserProps = {
  id: number;
  name: string;
};
export function RegisterUser() {
  const [nameUser, setNameUser] = useState("");
  const [listUser, setListUser] = useState<UserProps[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserProps | null>(null);

  function handleRegisterUser() {
    const user = {
      id: new Date().getTime(),
      name: nameUser,
    };
    setListUser((listPrev) => [...listPrev, user]);
    setNameUser("");
  }

  function handleOpenModal(user: UserProps) {
    setSelectedUser(user);
    setModalVisible(true);
  }

  function confirmRemove() {
    if (!selectedUser) return;

    setListUser((listPrev) =>
      listPrev.filter((item) => item.id !== selectedUser.id),
    );

    setModalVisible(false);
    setSelectedUser(null);
  }

  function handleDeleteUserAlert(user: UserProps) {
    Alert.alert("Remoção do usuário", `Remover ? ${user.name}`, [
      {
        text: "Cancelar",
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel",
      },
      {
        text: "Remover",
        onPress: () =>
          setListUser((listPrev) =>
            listPrev.filter((item) => item.id !== user.id),
          ),
      },
    ]);
  }

  return (
    <View style={styles.container}>
       <ModalCustom
        visible={modalVisible}
        selectedUser={selectedUser}
        setModalVisible={setModalVisible}
        confirmRemove={confirmRemove}
      />
      <View style={styles.header}>
        <Text style={styles.title}>SertaoComp</Text>
        <Text style={styles.date}>Sexta, 4 de Novembro de 2022.</Text>
      </View>

      <View style={styles.form}>
        <Input
          placeholder="digite o nome do participante"
          placeholderTextColor="#F4F4F5"
          onChangeText={(texto) => setNameUser(texto)}
          value={nameUser}
        />
        <ButtonCustom
          iconName="user-plus"
          variant="primary"
          onPressIn={handleRegisterUser}
        />
      </View>

      <Text style={styles.titleListUser}> Participantes</Text>

      {/*  <ScrollView contentContainerStyle={styles.listParticipant}>
        {listUser.length > 0 ? (
          listUser.map((user) => (
            <CardParticipant
              key={user.id}
              user={user}
              openModal={() => handleOpenModal(user)}
            />
          ))
        ) : (
          <Text style={styles.textListEmpty}>
            Nenhum participante {"\n"} cadastrado no evento sertaoComp
          </Text>
        )}
      </ScrollView> */}

      <FlatList
        data={listUser}
        contentContainerStyle={styles.listParticipant}
        keyExtractor={(user) => user.id + "-" + Date.now()}
        renderItem={({ item }) => (
          <CardParticipant
            key={item.id}
            user={item}
            openModal={() => handleOpenModal(item)}
          />
        )}
        ListEmptyComponent={() => (
          <Text style={styles.textListEmpty}>
            Nenhum participante {"\n"} cadastrado no evento sertaoComp
          </Text>
        )}
      />
     
    </View>
  );
}
